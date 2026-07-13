/** Допустимые статусы заявки в личном кабинете. */
const APPLICATION_STATUSES = [
  "NEW",
  "IN_REVIEW",
  "IN_PROGRESS",
  "COMPLETED",
  "CANCELLED",
];

/**
 * @typedef {object} Application
 * @property {number} id
 * @property {string} name
 * @property {string | null} companyName
 * @property {string} phone
 * @property {string | null} email
 * @property {string | null} comment
 * @property {string} status
 * @property {string} source
 * @property {number | null} calculatedCost
 * @property {number | null} calculatorBriefId
 * @property {(import("./calculatorBrief").CalculatorBrief & { id: number }) | null} [calculatorBrief]
 * @property {string} createdAt
 */

/**
 * @param {Record<string, unknown>} row
 * @param {(import("./calculatorBrief").CalculatorBrief & { id: number }) | null} [calculatorBrief]
 * @returns {Application}
 */
function applicationRowToApi(row, calculatorBrief = null) {
  return {
    id: Number(row.id),
    name: String(row.name),
    companyName: row.company_name != null ? String(row.company_name) : null,
    phone: String(row.phone),
    email: row.email != null ? String(row.email) : null,
    comment: row.additionally != null
      ? String(row.additionally)
      : row.comment != null
        ? String(row.comment)
        : null,
    status: String(row.status || "NEW"),
    source: String(row.source || "miniapp"),
    calculatedCost: row.calculated_cost != null ? Number(row.calculated_cost) : null,
    calculatorBriefId:
      row.calculator_brief_id != null ? Number(row.calculator_brief_id) : null,
    calculatorBrief,
    createdAt: row.created_at instanceof Date
      ? row.created_at.toISOString()
      : String(row.created_at),
  };
}

module.exports = {
  APPLICATION_STATUSES,
  applicationRowToApi,
};
