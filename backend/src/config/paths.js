const path = require("path");

/** Корневая папка backend-проекта (`backend/`, где лежат `package.json` и `storage/`). */
const backendRoot = path.join(__dirname, "..", "..");

/**
 * Путь к Excel с коэффициентами стоимости.
 * Переопределяется переменной окружения `COEFFICIENTS_XLSX_PATH`.
 */
const coefficientsXlsxPath =
  process.env.COEFFICIENTS_XLSX_PATH ||
  path.join(backendRoot, "storage", "coefficients.xlsx");

module.exports = {
  backendRoot,
  coefficientsXlsxPath,
};
