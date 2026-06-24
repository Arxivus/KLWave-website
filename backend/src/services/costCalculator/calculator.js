const { CostCalculationError } = require("./errors");

/**
 * Калькулятор оценки стоимости по коэффициентам из Excel.
 *
 * Входные поля (`projectType`, `audience`, `functions`, `deadlines`) должны совпадать
 * с **ключами** в колонке `key` таблицы (то есть с теми же строками, что выводит фронт в брифе).
 * Маппинг массива `formState.data` → эти поля выполняется в `models/frontendBrief.js`.
 */

/**
 * Возвращает Map коэффициентов для пары (category, type) или undefined, если такой группы нет.
 * @param {Map<string, Map<string, number>>} coefficientGroups — результат парсера.
 * @param {string} category — категория из Excel (например, project_type).
 * @param {string} type — тип коэффициента из Excel (например, base_price).
 * @returns {Map<string, number> | undefined}
 */
function getGroupMap(coefficientGroups, category, type) {
  const groupKey = `${category}|${type}`;
  return coefficientGroups.get(groupKey);
}

/**
 * Считает итоговую оценку стоимости по правилам из Excel.
 *
 * Логика (базовая модель):
 * 1) Берётся базовая цена по типу проекта: группа `project_type` + `base_price`, ключ = строка `type` из запроса.
 * 2) Добавляются надбавки за каждую выбранную аудиторию (если в Excel есть группа `audience` + `add_price`).
 *    Если для конкретной аудитории строки нет — вклад 0, в консоль пишется предупреждение (удобно расширять таблицу постепенно).
 * 3) Добавляются надбавки за каждую выбранную функцию: группа `function` + `add_price`, ключ = элемент массива `functions`.
 *    Если список функций **не пустой**, для каждой функции должна быть строка в Excel; иначе — ошибка.
 *    Если функций нет (пустой массив), группа `function|add_price` может отсутствовать.
 * 4) Итог умножается на множитель срока: группа `deadline` + `multiplier`, ключ = строка `deadlines`.
 *
 * @param {{
 *   projectType: string,
 *   audience: string[],
 *   functions: string[],
 *   deadlines: string
 * }} params — входные данные из брифа / query.
 * @param {Map<string, Map<string, number>>} coefficientGroups — сгруппированные коэффициенты из Excel.
 * @returns {{ calculatedCost: number }} поле `calculatedCost` совпадает с OpenAPI.
 * @throws {CostCalculationError} если отсутствует обязательная группа, ключ или множитель.
 */
function calculateEstimatedCost(params, coefficientGroups) {
  const { projectType, audience, functions, deadlines } = params;

  const baseMap = getGroupMap(coefficientGroups, "project_type", "base_price");

  if (!baseMap) {
    throw new CostCalculationError(
      "COEFF_MISSING_GROUP",
      'В Excel отсутствует группа коэффициентов «project_type» + «base_price». Добавьте хотя бы одну строку с такими category и type.',
    );
  }

  const basePrice = baseMap.get(projectType);

  if (basePrice === undefined) {
    throw new CostCalculationError(
      "COEFF_MISSING_KEY",
      `Не найдена базовая цена для типа проекта «${projectType}». Добавьте строку: category=project_type, type=base_price, key=${projectType}.`,
    );
  }

  /** Промежуточная сумма до умножения на срок — стартуем с базовой цены. */
  let subtotal = basePrice;

  const audienceMap = getGroupMap(coefficientGroups, "audience", "add_price");

  if (audienceMap) {
    for (const audienceKey of audience) {
      const add = audienceMap.get(audienceKey);

      if (add === undefined) {
        console.warn(
          `[costCalculator/calculator] Нет строки audience|add_price для «${audienceKey}» — вклад 0 (добавьте строку в Excel при необходимости).`,
        );
      } else {
        subtotal += add;
      }
    }
  }

  const functionMap = getGroupMap(coefficientGroups, "function", "add_price");

  if (functions.length > 0) {
    if (!functionMap) {
      throw new CostCalculationError(
        "COEFF_MISSING_GROUP",
        'В Excel отсутствует группа «function» + «add_price», а в запросе переданы функции. Добавьте строки в Excel или передайте пустой список functions.',
      );
    }

    for (const functionKey of functions) {
      const addPrice = functionMap.get(functionKey);

      if (addPrice === undefined) {
        throw new CostCalculationError(
          "COEFF_MISSING_KEY",
          `Не найдена надбавка за функцию «${functionKey}». Добавьте строку: category=function, type=add_price, key=${functionKey}.`,
        );
      }

      subtotal += addPrice;
    }
  }

  const deadlineMap = getGroupMap(coefficientGroups, "deadline", "multiplier");

  if (!deadlineMap) {
    throw new CostCalculationError(
      "COEFF_MISSING_GROUP",
      'В Excel отсутствует группа «deadline» + «multiplier». Добавьте строки для сроков разработки.',
    );
  }

  const multiplier = deadlineMap.get(deadlines);

  if (multiplier === undefined) {
    throw new CostCalculationError(
      "COEFF_MISSING_KEY",
      `Не найден множитель срока для «${deadlines}». Добавьте строку: category=deadline, type=multiplier, key=${deadlines}.`,
    );
  }

  /** Итог до округления — база + надбавки, затем срок. */
  const rawTotal = subtotal * multiplier;

  return {
    calculatedCost: Math.round(rawTotal),
  };
}

module.exports = {
  calculateEstimatedCost,
  getGroupMap,
};
