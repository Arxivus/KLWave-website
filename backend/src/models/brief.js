/**
 * OpenAPI schema: Brief (объект в API и строка в БД `briefs`).
 *
 * РАСХОЖДЕНИЕ С ФРОНТОМ (приоритет у фронта для POST /api/send):
 * - В мини-приложении бриф в состоянии формы хранится как массив из 5 ячеек; бэкенд принимает этот массив
 *   в поле `brief` и маппит его в эту структуру через `frontendBrief.js`.
 * - OpenAPI и GET /calculatedCost без `briefJson` используют уже нормализованные поля.
 *
 * @typedef {object} Brief
 * @property {string} type
 * @property {string[]} audience
 * @property {string[]} functions
 * @property {string} deadlines
 */

/**
 * @typedef {object} BriefRow
 * @property {number} id
 * @property {string} product_type
 * @property {string[]} audience
 * @property {string[]} functions
 * @property {string} deadlines
 * @property {Date} [created_at]
 */

function toStringArray(value, field) {
  if (value === undefined || value === null) {
    return { ok: false, message: `${field} is required` };
  }

  if (!Array.isArray(value)) {
    return { ok: false, message: `${field} must be an array of strings` };
  }

  const out = [];

  for (let i = 0; i < value.length; i += 1) {
    const item = value[i];

    if (typeof item !== "string") {
      return {
        ok: false,
        message: `${field}[${i}] must be a string`,
      };
    }

    out.push(item);
  }

  return { ok: true, value: out };
}

/**
 * @param {unknown} input
 * @returns {{ ok: true, value: Brief } | { ok: false, errors: string[] }}
 */
function parseBrief(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["brief must be an object"] };
  }

  /** @type {Record<string, unknown>} */
  const obj = input;

  if (typeof obj.type !== "string" || !obj.type.trim()) {
    errors.push("brief.type must be a non-empty string");
  }

  const audience = toStringArray(obj.audience, "brief.audience");

  if (!audience.ok) {
    errors.push(audience.message);
  }

  const functions = toStringArray(obj.functions, "brief.functions");

  if (!functions.ok) {
    errors.push(functions.message);
  }

  if (typeof obj.deadlines !== "string" || !obj.deadlines.trim()) {
    errors.push("brief.deadlines must be a non-empty string");
  }

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      type: obj.type.trim(),
      audience: audience.value,
      functions: functions.value,
      deadlines: obj.deadlines.trim(),
    },
  };
}

/**
 * Query params for GET /calculatedCost (arrays may be repeated keys or single string).
 * @param {Record<string, unknown>} query
 * @returns {{ ok: true, value: Brief } | { ok: false, errors: string[] }}
 */
function parseBriefFromCalculatedCostQuery(query) {
  const raw = {
    type: query.type,
    audience: normalizeQueryArray(query.audience),
    functions: normalizeQueryArray(query.functions),
    deadlines: query.deadlines,
  };

  return parseBrief(raw);
}

/**
 * @param {unknown} value
 * @returns {unknown[]}
 */
function normalizeQueryArray(value) {
  if (value === undefined || value === null) {
    return [];
  }

  if (Array.isArray(value)) {
    return value;
  }

  return [value];
}

/**
 * @param {Brief} brief
 * @returns {{ product_type: string, audience: string[], functions: string[], deadlines: string }}
 */
function briefToInsertRow(brief) {
  return {
    product_type: brief.type,
    audience: brief.audience,
    functions: brief.functions,
    deadlines: brief.deadlines,
  };
}

/**
 * @param {BriefRow} row
 * @returns {Brief}
 */
function briefRowToApi(row) {
  return {
    type: row.product_type,
    audience: row.audience,
    functions: row.functions,
    deadlines: row.deadlines,
  };
}

module.exports = {
  parseBrief,
  parseBriefFromCalculatedCostQuery,
  briefToInsertRow,
  briefRowToApi,
};
