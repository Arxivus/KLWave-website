const fs = require("fs");
const { coefficientsXlsxPath } = require("../../config/paths");
const { parseCoefficientsFile } = require("./parser");

/**
 * Кэш распарсенных коэффициентов + время изменения файла на диске.
 * @type {{
 *   mtimeMs: number,
 *   rows: Array<{ key: string, category: string, type: string, value: number, description: string }>,
 *   coefficientGroups: Map<string, Map<string, number>>
 * } | null}
 */
let cache = null;

/**
 * Считывает время последней модификации файла Excel (для авто-перезагрузки при правках).
 * @param {string} filePath — путь к .xlsx.
 * @returns {number} mtimeMs или 0, если файл недоступен.
 */
function getFileMtimeMs(filePath) {
  try {
    const stat = fs.statSync(filePath);
    return stat.mtimeMs;
  } catch {
    return 0;
  }
}

/**
 * Загружает (или перезагружает) коэффициенты из Excel и обновляет in-memory кэш.
 * @param {{ force?: boolean }} [options]
 * @param {boolean} [options.force] — если true, игнорирует кэш и читает файл заново.
 * @returns {Promise<Map<string, Map<string, number>>>} актуальные coefficientGroups.
 */
async function loadCoefficientGroups(options = {}) {
  const filePath = coefficientsXlsxPath;
  const mtimeMs = getFileMtimeMs(filePath);

  if (!options.force && cache && cache.mtimeMs === mtimeMs) {
    return cache.coefficientGroups;
  }

  console.log("[costCalculator/cache] Загрузка коэффициентов из файла:", filePath);

  const parsed = parseCoefficientsFile(filePath);

  cache = {
    mtimeMs,
    rows: parsed.rows,
    coefficientGroups: parsed.coefficientGroups,
  };

  console.log(
    "[costCalculator/cache] Загружено строк коэффициентов:",
    parsed.rows.length,
    "| групп:",
    parsed.coefficientGroups.size,
  );

  return cache.coefficientGroups;
}

/**
 * Синхронная «подогревательная» загрузка при старте сервера (удобно ловить ошибки файла сразу).
 * @returns {Promise<void>}
 */
async function warmUpCoefficientsCache() {
  await loadCoefficientGroups({ force: true });
}

module.exports = {
  loadCoefficientGroups,
  warmUpCoefficientsCache,
};
