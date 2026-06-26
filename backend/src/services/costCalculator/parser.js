const fs = require("fs");
const XLSX = require("xlsx");
const { CostCalculationError } = require("./errors");

/**
 * Парсер Excel с коэффициентами ценообразования.
 *
 * Задача модуля — только прочитать файл и превратить строки в структуру данных в памяти.
 * Бизнес-формула «сколько стоит проект» живёт в `calculator.js`.
 *
 * Формат листа: первая строка — заголовки `key`, `category`, `type`, `value`, `description`;
 * далее строки коэффициентов. Подробности для редакторов таблицы — в `docs/cost-calculation.md`.
 */

/** Обязательные колонки в первой строке Excel (регистр не важен). */
const REQUIRED_COLUMNS = ["key", "category", "type", "value", "description"];

/**
 * Приводит заголовок колонки к каноническому виду для сравнения.
 * @param {unknown} header — сырое значение из ячейки.
 * @returns {string} нормализованное имя колонки.
 */
function normalizeHeaderName(header) {
  return String(header ?? "")
    .trim()
    .toLowerCase();
}

/**
 * Проверяет, что в первой строке листа присутствуют все обязательные колонки.
 * @param {string[]} headerCells — первая строка таблицы (массив заголовков).
 * @throws {CostCalculationError} если не хватает колонки.
 */
function validateHeaderRow(headerCells) {
  const normalized = headerCells.map(normalizeHeaderName);
  const missing = REQUIRED_COLUMNS.filter((col) => !normalized.includes(col));

  if (missing.length > 0) {
    throw new CostCalculationError(
      "COEFF_INVALID_STRUCTURE",
      `В Excel не хватает обязательных колонок: ${missing.join(", ")}. Ожидаются: ${REQUIRED_COLUMNS.join(", ")}.`,
    );
  }
}

/**
 * Строит соответствие «каноническое имя колонки» → индекс столбца в матрице.
 * @param {unknown[]} headerRow — первая строка листа.
 * @returns {Record<string, number>} например { key: 0, category: 1, ... }.
 */
function buildColumnIndexMap(headerRow) {
  /** @type {Record<string, number>} */
  const map = {};

  for (let i = 0; i < headerRow.length; i += 1) {
    const canon = normalizeHeaderName(headerRow[i]);

    if (!canon) {
      continue;
    }

    map[canon] = i;
  }

  validateHeaderRow(Object.keys(map));

  return map;
}

/**
 * Преобразует значение ячейки «коэффициент» в число (цена или множитель).
 * @param {unknown} raw — значение из колонки value.
 * @param {number} rowNumber — номер строки в Excel (для сообщения об ошибке).
 * @returns {number} валидное конечное число.
 * @throws {CostCalculationError} если число невалидно.
 */
function parseNumericValue(raw, rowNumber) {
  if (raw === "" || raw === null || raw === undefined) {
    throw new CostCalculationError(
      "COEFF_INVALID_VALUE",
      `Строка ${rowNumber}: колонка «value» пустая — ожидается число.`,
    );
  }

  const n = Number(raw);

  if (!Number.isFinite(n)) {
    throw new CostCalculationError(
      "COEFF_INVALID_VALUE",
      `Строка ${rowNumber}: значение «${raw}» в колонке «value» не является конечным числом.`,
    );
  }

  return n;
}

/**
 * Читает одну строку данных из матрицы листа.
 * @param {unknown[]} line — массив ячеек строки.
 * @param {Record<string, number>} colIndex — индексы колонок по каноническим именам.
 * @param {number} excelRowNumber — номер строки в Excel (1-based, как в UI).
 * @returns {{ key: string, category: string, type: string, value: number, description: string } | null}
 *          null если строка полностью пустая (часто в конце файла).
 */
function readDataRow(line, colIndex, excelRowNumber) {
  const key = String(line[colIndex.key] ?? "").trim();
  const category = String(line[colIndex.category] ?? "").trim();
  const type = String(line[colIndex.type] ?? "").trim();
  const description = String(line[colIndex.description] ?? "").trim();

  if (!key && !category && !type && line[colIndex.value] === "") {
    return null;
  }

  if (!key) {
    throw new CostCalculationError(
      "COEFF_INVALID_ROW",
      `Строка ${excelRowNumber}: пустой «key» — строка не может быть интерпретирована.`,
    );
  }

  if (!category) {
    throw new CostCalculationError(
      "COEFF_INVALID_ROW",
      `Строка ${excelRowNumber}: пустой «category» для ключа «${key}».`,
    );
  }

  if (!type) {
    throw new CostCalculationError(
      "COEFF_INVALID_ROW",
      `Строка ${excelRowNumber}: пустой «type» для ключа «${key}».`,
    );
  }

  const value = parseNumericValue(line[colIndex.value], excelRowNumber);

  return { key, category, type, value, description };
}

/**
 * Группирует строки коэффициентов по паре (category|type) для расширения без смены кода парсера.
 * При дубликате (одинаковые category, type, key) последняя строка перезаписывает предыдущую (с предупреждением в консоль).
 * @param {Array<{ key: string, category: string, type: string, value: number, description: string }>} rows
 * @returns {Map<string, Map<string, number>>} ключ группы → (ключ строки Excel → числовое значение).
 */
function buildCoefficientGroups(rows) {
  /** Итоговая структура: "category|type" -> Map(key -> value) */
  const groups = new Map();

  for (const row of rows) {
    const groupKey = `${row.category}|${row.type}`;

    if (!groups.has(groupKey)) {
      groups.set(groupKey, new Map());
    }

    const inner = groups.get(groupKey);

    if (inner.has(row.key)) {
      console.warn(
        `[costCalculator/parser] Дубликат коэффициента: группа «${groupKey}», ключ «${row.key}» — используется последнее значение (${row.value}).`,
      );
    }

    inner.set(row.key, row.value);
  }

  return groups;
}

/**
 * Читает файл coefficients.xlsx, валидирует структуру и возвращает сгруппированные коэффициенты.
 * @param {string} filePath — абсолютный путь к .xlsx.
 * @returns {{
 *   rows: Array<{ key: string, category: string, type: string, value: number, description: string }>,
 *   coefficientGroups: Map<string, Map<string, number>>
 * }}
 * @throws {CostCalculationError} при отсутствии файла, пустом файле или неверной структуре.
 */
function parseCoefficientsFile(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new CostCalculationError(
      "COEFF_FILE_MISSING",
      `Файл коэффициентов не найден по пути: ${filePath}`,
    );
  }

  const buffer = fs.readFileSync(filePath);
  const workbook = XLSX.read(buffer, { type: "buffer" });

  if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
    throw new CostCalculationError(
      "COEFF_INVALID_STRUCTURE",
      "В файле Excel нет ни одного листа.",
    );
  }

  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  if (!sheet) {
    throw new CostCalculationError(
      "COEFF_INVALID_STRUCTURE",
      `Лист «${sheetName}» недоступен после чтения файла.`,
    );
  }

  /** Матрица: первая строка — заголовки, далее данные. */
  const matrix = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

  if (!matrix.length) {
    throw new CostCalculationError(
      "COEFF_INVALID_STRUCTURE",
      "Файл коэффициентов пуст (нет даже строки заголовков).",
    );
  }

  const headerRow = matrix[0];
  const colIndex = buildColumnIndexMap(headerRow);
  const rows = [];

  for (let i = 1; i < matrix.length; i += 1) {
    const line = matrix[i];
    const excelRowNumber = i + 1;
    const parsed = readDataRow(line, colIndex, excelRowNumber);

    if (parsed === null) {
      continue;
    }

    rows.push(parsed);
  }

  if (rows.length === 0) {
    throw new CostCalculationError(
      "COEFF_INVALID_STRUCTURE",
      "В файле нет ни одной строки с коэффициентами (после заголовка).",
    );
  }

  const coefficientGroups = buildCoefficientGroups(rows);

  return { rows, coefficientGroups };
}

module.exports = {
  parseCoefficientsFile,
  REQUIRED_COLUMNS,
};
