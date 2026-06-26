const { sendLeadToYougileInboxTask } = require("./yougileTaskChat");
const { createYougileLeadTask } = require("./yougileCrmTask");

/**
 * После сохранения лида: задача в колонке CRM (YOUGILE_CRM_COLUMN_ID) и/или сообщение
 * в чат задачи «входящие» (YOUGILE_INBOX_TASK_ID).
 *
 * @param {{
 *   contactId: number,
 *   briefId: number | null,
 *   user: import("../models/userBase").UserBase,
 *   briefPayload: object | null,
 *   notificationText: string
 * }} payload
 * @returns {Promise<{
 *   queued: boolean,
 *   externalRef: string,
 *   yougileMessageSent?: boolean,
 *   crmTaskCreated?: boolean,
 *   crmTaskId?: string,
 *   crmError?: string,
 *   crmSkipped?: string,
 *   inboxError?: string
 * }>}
 */
async function queueLeadForYougile(payload) {
  const externalRef = `local:${payload.contactId}`;
  let crmTaskCreated = false;
  /** @type {string | undefined} */
  let crmTaskId;
  /** @type {string | undefined} */
  let crmError;
  /** @type {string | undefined} */
  let crmSkipped;
  let yougileMessageSent = false;
  /** @type {string | undefined} */
  let inboxError;

  try {
    const crm = await createYougileLeadTask({
      user: payload.user,
      description: payload.notificationText,
      contactId: payload.contactId,
    });

    if (crm.created) {
      crmTaskCreated = true;
      crmTaskId = crm.taskId;
      console.log("[yougile] Задача в CRM создана", crm.taskId);
    } else if (crm.skippedReason) {
      crmSkipped = crm.skippedReason;
      console.warn("[yougile] CRM пропуск:", crm.skippedReason);
    }
  } catch (err) {
    crmError = err instanceof Error ? err.message : String(err);
    console.error("[yougile] CRM (создание задачи):", crmError);
  }

  try {
    const result = await sendLeadToYougileInboxTask(payload.notificationText);
    yougileMessageSent = result.sent;
  } catch (err) {
    inboxError = err instanceof Error ? err.message : String(err);
    console.error("[yougile] Не удалось отправить сообщение в чат задачи:", inboxError);
  }

  const queued = crmTaskCreated || yougileMessageSent;

  if (!queued) {
    if (crmError) {
      console.warn(
        "[yougile] Карточка в CRM не создана из‑за ошибки (часто сеть/DNS/TLS). См. строку «[yougile] CRM (создание задачи)» выше.",
      );
    } else if (crmSkipped) {
      console.warn("[yougile] Карточка в CRM не создана:", crmSkipped, "— проверьте backend/.env");
    } else {
      console.warn(
        "[yougile] Лид не попал в YouGile: задайте YOUGILE_CRM_COLUMN_ID и/или YOUGILE_INBOX_TASK_ID.",
      );
    }
  }

  return {
    queued,
    externalRef,
    yougileMessageSent,
    crmTaskCreated,
    crmTaskId,
    crmError,
    crmSkipped,
    inboxError,
  };
}

module.exports = {
  queueLeadForYougile,
};
