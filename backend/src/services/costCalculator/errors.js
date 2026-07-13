/**
 * Базовая ошибка домена расчёта стоимости.
 * Поле `code` удобно для логов и ответа API (без привязки к тексту сообщения).
 */
class CostCalculationError extends Error {
  /**
   * @param {string} code — машинный код ошибки (например, COEFF_FILE_MISSING).
   * @param {string} message — человекочитаемое описание на русском.
   */
  constructor(code, message) {
    super(message);
    this.name = "CostCalculationError";
    this.code = code;
  }
}

module.exports = {
  CostCalculationError,
};
