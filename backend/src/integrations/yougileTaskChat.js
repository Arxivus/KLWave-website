const { getYougileApiKey, getYougileBaseUrl } = require("./yougileAuth");
const { yougileInboxTaskId } = require("../config/env");
const { formatFetchFailure } = require("../utils/fetchFailureMessage");

/**
 * POST /api-v2/chats/{taskId}/messages — сообщение в чат задачи (Bearer YOUGILE_API_KEY).
 *
 * @param {string} taskId — UUID/id задачи в YouGile.
 * @param {string} text — текст сообщения (plain).
 * @param {{ label?: string }} [options]
 * @returns {Promise<{ sent: boolean, messageId?: string }>}
 */
async function sendTaskChatMessageV2(taskId, text, options = {}) {
  const apiKey = await getYougileApiKey();

  if (!apiKey) {
    throw new Error("YouGile API-ключ не настроен");
  }

  const url = `${getYougileBaseUrl()}/api-v2/chats/${encodeURIComponent(taskId)}/messages`;

  let response;

  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        text,
        textHtml: "",
        label: options.label || "",
      }),
      signal: AbortSignal.timeout(45_000),
    });
  } catch (err) {
    throw new Error(`YouGile chat: ${formatFetchFailure(err)}`);
  }

  const bodyText = await response.text();
  let data;

  try {
    data = bodyText ? JSON.parse(bodyText) : {};
  } catch {
    data = { raw: bodyText };
  }

  if (!response.ok) {
    throw new Error(
      data.message || data.error || `YouGile chat message HTTP ${response.status}`,
    );
  }

  return {
    sent: true,
    messageId: data.id != null ? String(data.id) : undefined,
  };
}

/**
 * Отправляет текст заявки в чат задачи из YOUGILE_INBOX_TASK_ID (если задан).
 *
 * @param {string} text — готовый текст уведомления.
 * @returns {Promise<{ sent: boolean, skippedReason?: string }>}
 */
async function sendLeadToYougileInboxTask(text) {
  if (!yougileInboxTaskId) {
    console.warn(
      "[yougile] Пропуск: задайте YOUGILE_INBOX_TASK_ID (id задачи «входящие» из навигатора объектов YouGile).",
    );

    return { sent: false, skippedReason: "missing_inbox_task_id" };
  }

  const result = await sendTaskChatMessageV2(yougileInboxTaskId, text, {
    label: "KL Wave",
  });

  console.log("[yougile] Сообщение отправлено в чат задачи", yougileInboxTaskId);

  return result;
}

module.exports = {
  sendTaskChatMessageV2,
  sendLeadToYougileInboxTask,
};
