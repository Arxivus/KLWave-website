/**
 * @typedef {object} CalculatorBrief
 * @property {number} taskIndex — индекс задачи в costForm.js (0, 1, 2…).
 * @property {string[][]} selectedOptions — выбранные selectedText по шагам.
 * @property {number} quantity — количество (для per-device pricing).
 * @property {number | null} [calculatedCost] — итоговая оценка в ₽.
 */

/**
 * @typedef {object} CalculatorBriefRow
 * @property {number} id
 * @property {number} task_index
 * @property {string[][]} selected_options
 * @property {number} quantity
 * @property {number | null} calculated_cost
 * @property {Date} [created_at]
 */

/**
 * Валидирует объект калькулятора (costJson / calculatorBrief).
 *
 * @param {unknown} input
 * @returns {{ ok: true, value: CalculatorBrief } | { ok: false, errors: string[] }}
 */
function parseCalculatorBrief(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["calculatorBrief must be an object"] };
  }

  /** @type {Record<string, unknown>} */
  const obj = input;
  const taskIndex = Number(obj.taskIndex);

  if (!Number.isInteger(taskIndex) || taskIndex < 0) {
    errors.push("calculatorBrief.taskIndex must be a non-negative integer");
  }

  if (!Array.isArray(obj.selectedOptions)) {
    errors.push("calculatorBrief.selectedOptions must be an array of string arrays");
  }

  /** @type {string[][]} */
  const selectedOptions = [];

  if (Array.isArray(obj.selectedOptions)) {
    for (let i = 0; i < obj.selectedOptions.length; i += 1) {
      const step = obj.selectedOptions[i];

      if (!Array.isArray(step)) {
        errors.push(`calculatorBrief.selectedOptions[${i}] must be an array of strings`);
        break;
      }

      selectedOptions.push(
        step
          .filter((item) => typeof item === "string" && item.trim())
          .map((item) => item.trim()),
      );
    }
  }

  const quantityRaw = obj.quantity;
  const quantity =
    quantityRaw === undefined || quantityRaw === null ? 1 : Number(quantityRaw);

  if (!Number.isFinite(quantity) || quantity < 1) {
    errors.push("calculatorBrief.quantity must be a number >= 1");
  }

  let calculatedCost = null;

  if (obj.calculatedCost !== undefined && obj.calculatedCost !== null) {
    const n = Number(obj.calculatedCost);

    if (!Number.isFinite(n) || n < 0) {
      errors.push("calculatorBrief.calculatedCost must be a non-negative number");
    } else {
      calculatedCost = Math.round(n);
    }
  }

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      taskIndex,
      selectedOptions,
      quantity: Math.floor(quantity),
      calculatedCost,
    },
  };
}

/**
 * @param {CalculatorBrief} brief
 * @returns {{ task_index: number, selected_options: string[][], quantity: number, calculated_cost: number | null }}
 */
function calculatorBriefToInsertRow(brief) {
  return {
    task_index: brief.taskIndex,
    selected_options: brief.selectedOptions,
    quantity: brief.quantity,
    calculated_cost: brief.calculatedCost ?? null,
  };
}

/**
 * @param {CalculatorBriefRow} row
 * @returns {CalculatorBrief & { id: number, createdAt?: string }}
 */
function calculatorBriefRowToApi(row) {
  return {
    id: Number(row.id),
    taskIndex: Number(row.task_index),
    selectedOptions: Array.isArray(row.selected_options) ? row.selected_options : [],
    quantity: Number(row.quantity),
    calculatedCost: row.calculated_cost != null ? Number(row.calculated_cost) : null,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : row.created_at != null
          ? String(row.created_at)
          : undefined,
  };
}

module.exports = {
  parseCalculatorBrief,
  calculatorBriefToInsertRow,
  calculatorBriefRowToApi,
};
