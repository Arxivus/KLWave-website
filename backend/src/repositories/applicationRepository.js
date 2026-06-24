const { pool } = require("../db/pool");
const { calculatorBriefRowToApi } = require("../models/calculatorBrief");

/**
 * @param {number} userId
 * @param {{ limit?: number, offset?: number }} [options]
 * @returns {Promise<{ items: Record<string, unknown>[], total: number }>}
 */
async function listApplicationsByUserId(userId, options = {}) {
  const limit = Math.min(Math.max(options.limit ?? 50, 1), 100);
  const offset = Math.max(options.offset ?? 0, 0);

  const countResult = await pool.query(
    `SELECT COUNT(*)::int AS total FROM contact_submissions WHERE user_id = $1`,
    [userId],
  );

  const result = await pool.query(
    `SELECT cs.*,
            cb.id AS cb_id,
            cb.task_index,
            cb.selected_options,
            cb.quantity,
            cb.calculated_cost AS cb_calculated_cost,
            cb.created_at AS cb_created_at
     FROM contact_submissions cs
     LEFT JOIN calculator_briefs cb ON cb.id = cs.calculator_brief_id
     WHERE cs.user_id = $1
     ORDER BY cs.created_at DESC
     LIMIT $2 OFFSET $3`,
    [userId, limit, offset],
  );

  return {
    items: result.rows.map(mapApplicationRow),
    total: countResult.rows[0]?.total ?? 0,
  };
}

/**
 * @param {number} userId
 * @param {number} applicationId
 * @returns {Promise<Record<string, unknown> | null>}
 */
async function findApplicationByIdForUser(userId, applicationId) {
  const result = await pool.query(
    `SELECT cs.*,
            cb.id AS cb_id,
            cb.task_index,
            cb.selected_options,
            cb.quantity,
            cb.calculated_cost AS cb_calculated_cost,
            cb.created_at AS cb_created_at
     FROM contact_submissions cs
     LEFT JOIN calculator_briefs cb ON cb.id = cs.calculator_brief_id
     WHERE cs.id = $1 AND cs.user_id = $2`,
    [applicationId, userId],
  );

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  return mapApplicationRow(row);
}

/**
 * @param {Record<string, unknown>} row
 * @returns {Record<string, unknown>}
 */
function mapApplicationRow(row) {
  /** @type {(import("../models/calculatorBrief").CalculatorBrief & { id: number }) | null} */
  let calculatorBrief = null;

  if (row.cb_id != null) {
    calculatorBrief = calculatorBriefRowToApi({
      id: row.cb_id,
      task_index: row.task_index,
      selected_options: row.selected_options,
      quantity: row.quantity,
      calculated_cost: row.cb_calculated_cost,
      created_at: row.cb_created_at,
    });
  }

  const { applicationRowToApi } = require("../models/application");

  return applicationRowToApi(row, calculatorBrief);
}

module.exports = {
  listApplicationsByUserId,
  findApplicationByIdForUser,
};
