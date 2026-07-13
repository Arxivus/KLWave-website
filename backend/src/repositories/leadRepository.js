const { pool } = require("../db/pool");
const { calculatorBriefToInsertRow } = require("../models/calculatorBrief");

/**
 * Сохраняет заявку: контакт + опционально строка в `calculator_briefs`.
 *
 * @param {{
 *   name: string,
 *   companyName?: string,
 *   phone: string,
 *   additionally?: string,
 *   email?: string | null,
 *   comment?: string | null,
 *   userId?: number | null,
 *   source?: string,
 *   status?: string,
 *   calculatedCost?: number | null,
 *   briefPayload?: object | null,
 *   calculatorBrief?: import("../models/calculatorBrief").CalculatorBrief | null
 * }} params
 * @returns {Promise<{ contactId: number, calculatorBriefId: number | null }>}
 */
async function insertLeadWithBrief(params) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    let resolvedUserId = params.userId ?? null;

    if (!resolvedUserId && params.email) {
      const userByEmail = await client.query(
        `SELECT id
         FROM users
         WHERE lower(trim(email)) = $1
         LIMIT 1`,
        [String(params.email).trim().toLowerCase()],
      );
      resolvedUserId = userByEmail.rows[0]?.id ?? null;
    }

    /** Идентификатор строки в calculator_briefs. */
    let calculatorBriefId = null;

    if (params.calculatorBrief) {
      const row = calculatorBriefToInsertRow({
        ...params.calculatorBrief,
        calculatedCost:
          params.calculatorBrief.calculatedCost ?? params.calculatedCost ?? null,
      });

      const br = await client.query(
        `INSERT INTO calculator_briefs (task_index, selected_options, quantity, calculated_cost)
         VALUES ($1, $2, $3, $4)
         RETURNING id`,
        [row.task_index, JSON.stringify(row.selected_options), row.quantity, row.calculated_cost],
      );

      calculatorBriefId = br.rows[0].id;
    }

    const row = await client.query(
      `INSERT INTO contact_submissions
        (name, company_name, phone, additionally, calculator_brief_id, brief_payload,
         user_id, email, comment, source, status, calculated_cost)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING id`,
      [
        params.name,
        params.companyName ?? "",
        params.phone,
        params.additionally === "" ? null : (params.additionally ?? null),
        calculatorBriefId,
        params.briefPayload ?? null,
        resolvedUserId,
        params.email ?? null,
        params.comment ?? null,
        params.source ?? "miniapp",
        params.status ?? "NEW",
        params.calculatedCost ?? null,
      ],
    );

    await client.query("COMMIT");

    return {
      contactId: row.rows[0].id,
      calculatorBriefId,
    };
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

/**
 * Привязывает "гостевые" заявки к пользователю по email после регистрации.
 * Берёт только заявки без user_id, чтобы не перетирать уже связанные записи.
 *
 * @param {{ userId: number, email: string }} params
 * @returns {Promise<number>} количество обновлённых заявок.
 */
async function attachAnonymousLeadsToUserByEmail(params) {
  const normalizedEmail = String(params.email || "").trim().toLowerCase();

  if (!normalizedEmail) {
    return 0;
  }

  const result = await pool.query(
    `UPDATE contact_submissions
     SET user_id = $1
     WHERE user_id IS NULL
       AND email IS NOT NULL
       AND lower(trim(email)) = $2`,
    [params.userId, normalizedEmail],
  );

  return result.rowCount ?? 0;
}

module.exports = {
  insertLeadWithBrief,
  attachAnonymousLeadsToUserByEmail,
};
