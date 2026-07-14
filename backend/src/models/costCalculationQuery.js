/**
 * Разбор query/body для калькулятора «Калькулятор стоимости» (CostContext на фронте).
 *
 * GET /calculatedCost?costJson=encodeURIComponent(JSON.stringify({
 *   taskIndex: 0,
 *   selectedOptions: [["..."], ["...", "..."]],
 *   quantity: 1
 * }))
 *
 * @param {Record<string, unknown>} query
 * @returns {{ ok: true, value: { taskIndex: number, selectedOptions: string[][], quantity: number } } | { ok: false, errors: string[] }}
 */
function parseCostCalculationQuery(query) {
  const raw = query.costJson;

  if (raw === undefined || raw === null || String(raw).trim() === "") {
    return { ok: false, errors: ["missing_costJson"] };
  }

  try {
    const decoded = decodeURIComponent(String(raw));
    const data = JSON.parse(decoded);

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { ok: false, errors: ["costJson должен быть объектом JSON"] };
    }

    const taskIndex = Number(data.taskIndex);

    if (!Number.isInteger(taskIndex) || taskIndex < 0) {
      return { ok: false, errors: ["costJson.taskIndex — неотрицательное целое число"] };
    }

    if (!Array.isArray(data.selectedOptions)) {
      return { ok: false, errors: ["costJson.selectedOptions — массив массивов строк"] };
    }

    /** @type {string[][]} */
    const selectedOptions = [];

    for (let i = 0; i < data.selectedOptions.length; i += 1) {
      const step = data.selectedOptions[i];

      if (!Array.isArray(step)) {
        return { ok: false, errors: [`costJson.selectedOptions[${i}] должен быть массивом строк`] };
      }

      selectedOptions.push(
        step.filter((item) => typeof item === "string" && item.trim()).map((item) => item.trim()),
      );
    }

    const quantityRaw = data.quantity;
    const quantity =
      quantityRaw === undefined || quantityRaw === null ? 1 : Number(quantityRaw);

    if (!Number.isFinite(quantity) || quantity < 1) {
      return { ok: false, errors: ["costJson.quantity — число >= 1"] };
    }

    return {
      ok: true,
      value: {
        taskIndex,
        selectedOptions,
        quantity: Math.floor(quantity),
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);

    return {
      ok: false,
      errors: [`costJson не удалось разобрать: ${message}`],
    };
  }
}

module.exports = {
  parseCostCalculationQuery,
};
