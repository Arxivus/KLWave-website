const { CostCalculationError } = require("./errors");

/**
 * Ключ опции в Excel: «индекс задачи|selectedText» (как на фронте в CostContext).
 * @param {number} taskIndex
 * @param {string} selectedText
 */
function optionKey(taskIndex, selectedText) {
  return `${taskIndex}|${selectedText}`;
}

/**
 * @param {Map<string, Map<string, number>>} groups
 * @param {string} category
 * @param {string} type
 * @returns {Map<string, number> | undefined}
 */
function getGroup(groups, category, type) {
  return groups.get(`${category}|${type}`);
}

/**
 * @param {Map<string, Map<string, number>>} groups
 * @param {number} taskIndex
 * @param {string[][]} selectedOptions
 */
function detectCounterSelection(groups, taskIndex, selectedOptions) {
  const modeMap = getGroup(groups, "cost_option", "mode");

  if (!modeMap) {
    return false;
  }

  for (const stepOptions of selectedOptions) {
    for (const selectedText of stepOptions) {
      if (modeMap.has(optionKey(taskIndex, selectedText))) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Расчёт стоимости страницы «Калькулятор» — та же формула, что `calculateTotalCost` в `CostContext.jsx`.
 *
 * @param {{
 *   taskIndex: number,
 *   selectedOptions: string[][],
 *   quantity?: number
 * }} params
 * @param {Map<string, Map<string, number>>} coefficientGroups
 * @returns {{ calculatedCost: number }}
 */
function calculateCostPageTotal(params, coefficientGroups) {
  const taskIndex = params.taskIndex;
  const selectedOptions = params.selectedOptions;
  const quantity = Math.max(1, Number(params.quantity) || 1);

  if (!Number.isInteger(taskIndex) || taskIndex < 0) {
    throw new CostCalculationError("COST_INVALID_TASK", "taskIndex должен быть неотрицательным целым числом.");
  }

  if (!Array.isArray(selectedOptions)) {
    throw new CostCalculationError("COST_INVALID_OPTIONS", "selectedOptions должен быть массивом массивов строк.");
  }

  const baseMap = getGroup(coefficientGroups, "cost_task", "base");
  const baseKey = String(taskIndex);

  if (!baseMap || !baseMap.has(baseKey)) {
    throw new CostCalculationError(
      "COEFF_MISSING_KEY",
      `Не найдена базовая цена для задачи ${taskIndex}. Добавьте строку: category=cost_task, type=base, key=${baseKey}.`,
    );
  }

  let totalCost = baseMap.get(baseKey);
  let multiplier = 1;

  const addMap = getGroup(coefficientGroups, "cost_option", "add");
  const multMap = getGroup(coefficientGroups, "cost_option", "multiplier");
  const counterAddMap = getGroup(coefficientGroups, "cost_option", "counter_add");
  const modeMap = getGroup(coefficientGroups, "cost_option", "mode");
  const hasCounterOption = detectCounterSelection(coefficientGroups, taskIndex, selectedOptions);
  const usePerDevicePricing = (totalCost === 0 || totalCost == null) && hasCounterOption;
  let selectedCounterKey = null;

  for (const stepOptions of selectedOptions) {
    if (!Array.isArray(stepOptions)) {
      continue;
    }

    for (const selectedText of stepOptions) {
      if (typeof selectedText !== "string" || !selectedText.trim()) {
        continue;
      }

      const key = optionKey(taskIndex, selectedText);

      if (modeMap?.has(key)) {
        selectedCounterKey = key;
        continue;
      }

      const coeff = multMap?.get(key);

      if (coeff !== undefined) {
        multiplier *= coeff;
        continue;
      }

      const add = addMap?.get(key);

      if (add === undefined) {
        continue;
      }

      if (usePerDevicePricing) {
        totalCost += add * quantity;
      } else {
        totalCost += add;
      }
    }
  }

  // Отдельная надбавка за каждое добавленное устройство (сверх первого).
  if (selectedCounterKey && quantity > 1) {
    const perExtraDeviceAdd = counterAddMap?.get(selectedCounterKey);

    if (perExtraDeviceAdd !== undefined) {
      totalCost += perExtraDeviceAdd * (quantity - 1);
    }
  }

  return {
    calculatedCost: Math.round(totalCost * multiplier),
  };
}

module.exports = {
  calculateCostPageTotal,
  optionKey,
};
