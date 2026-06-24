/** Бриф с фронта: массив `data[0..4]` (шаги 0–3 + строка цены UI; `[4]` в расчёт не входит). */

/** Подмена устаревших/опечаточных формулировок сроков (ключи в Excel — как в `requestForm.js`). */
const DEADLINE_ALIASES = {
  "Средние (1-3 месяца)": "Средне (1-3 месяца)",
};

/** Значение опции «все типы ЦА» из `src/constants/requestForm.js` — для Excel считаем как сумму трёх аудиторий. */
const AUDIENCE_ALL_KEY = "Все выше перечисленное";

/** Три аудитории, которые входят в опцию «Все выше перечисленное» (совпадают с вариантами шага 1). */
const AUDIENCE_ALL_EXPAND = [
  "Клиенты (внешние)",
  "Сотрудники",
  "Новая аудитория",
];

/**
 * Разворачивает выбранную аудиторию в список ключей для расчёта (надбавки в Excel по каждому ключу).
 * @param {unknown} raw — значение из ячейки брифа [1] (обычно строка).
 * @returns {string[]} список ключей для группы audience|add_price.
 */
function expandAudienceKeys(raw) {
  if (raw === null || raw === undefined || raw === "") {
    return [];
  }

  if (typeof raw === "string") {
    if (raw === AUDIENCE_ALL_KEY) {
      return [...AUDIENCE_ALL_EXPAND];
    }

    return [raw];
  }

  if (Array.isArray(raw)) {
    const out = [];

    for (const item of raw) {
      if (typeof item === "string") {
        out.push(...expandAudienceKeys(item));
      }
    }

    return out;
  }

  return [];
}

/**
 * Приводит значение функций шага 2 к массиву строк.
 * @param {unknown} raw — ячейка брифа [2].
 * @returns {string[]}
 */
function normalizeFunctions(raw) {
  if (Array.isArray(raw)) {
    return raw.filter((x) => typeof x === "string");
  }

  if (typeof raw === "string" && raw.trim()) {
    return [raw.trim()];
  }

  return [];
}

/**
 * Проверяет и нормализует массив ответов фронта (formState.data) для расчёта стоимости и сохранения.
 *
 * @param {unknown} briefArray — массив из формы (ожидается длина 4 или 5; 5-й элемент — строка цены UI, игнорируется).
 * @returns {{ ok: true, raw: unknown[], normalized: import("./brief").Brief } | { ok: false, errors: string[] }}
 */
function parseFrontendBriefArray(briefArray) {
  if (!Array.isArray(briefArray)) {
    return { ok: false, errors: ["brief должен быть массивом (как в FormContext.data)"] };
  }

  if (briefArray.length < 4) {
    return {
      ok: false,
      errors: [
        "В brief-массиве должны быть минимум 4 ответа: тип, аудитория, функции, сроки (как на шагах 0–3).",
      ],
    };
  }

  const type = typeof briefArray[0] === "string" ? briefArray[0].trim() : "";

  if (!type) {
    return { ok: false, errors: ["brief[0]: тип продукта (строка) обязателен"] };
  }

  const audienceKeys = expandAudienceKeys(briefArray[1]);

  if (audienceKeys.length === 0) {
    return { ok: false, errors: ["brief[1]: выберите целевую аудиторию (непустая строка)"] };
  }

  const functions = normalizeFunctions(briefArray[2]);

  const deadlinesRaw =
    typeof briefArray[3] === "string" ? briefArray[3].trim() : "";

  if (!deadlinesRaw) {
    return { ok: false, errors: ["brief[3]: срок (строка) обязателен"] };
  }

  const deadlines = DEADLINE_ALIASES[deadlinesRaw] ?? deadlinesRaw;

  return {
    ok: true,
    raw: briefArray,
    normalized: {
      type,
      audience: audienceKeys,
      functions,
      deadlines,
    },
  };
}

module.exports = {
  parseFrontendBriefArray,
  expandAudienceKeys,
  normalizeFunctions,
  AUDIENCE_ALL_KEY,
};
