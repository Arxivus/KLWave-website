const { parseBriefFromCalculatedCostQuery } = require("./brief");
const { parseFrontendBriefArray } = require("./frontendBrief");
const { parseCostCalculationQuery } = require("./costCalculationQuery");

/**
 * Разбор query для GET /calculatedCost.
 *
 * Приоритет:
 * 1. `costJson` — калькулятор стоимости (`CostContext`, `src/constants/costForm.js`).
 * 2. `briefJson` — бриф мини-приложения (`FormContext.data`).
 * 3. OpenAPI-query: `type`, `audience`, `functions`, `deadlines`.
 *
 * @param {Record<string, unknown>} query
 */
function parseCalculatedCostQuery(query) {
  const costParsed = parseCostCalculationQuery(query);

  if (costParsed.ok) {
    return {
      ok: true,
      value: costParsed.value,
      source: "cost_page_json",
    };
  }

  if (!costParsed.errors.includes("missing_costJson")) {
    return costParsed;
  }

  const briefJsonRaw = query.briefJson;

  if (briefJsonRaw !== undefined && briefJsonRaw !== null && String(briefJsonRaw).trim() !== "") {
    try {
      const decoded = decodeURIComponent(String(briefJsonRaw));
      /** Распарсенный массив ответов с фронта. */
      const arr = JSON.parse(decoded);
      const parsed = parseFrontendBriefArray(arr);

      if (!parsed.ok) {
        return parsed;
      }

      return {
        ok: true,
        value: parsed.normalized,
        source: "frontend_brief_json",
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);

      return {
        ok: false,
        errors: [`Параметр briefJson не удалось разобрать как JSON: ${message}`],
      };
    }
  }

  const openapi = parseBriefFromCalculatedCostQuery(query);

  if (!openapi.ok) {
    return openapi;
  }

  return {
    ok: true,
    value: openapi.value,
    source: "openapi_query",
  };
}

module.exports = {
  parseCalculatedCostQuery,
};
