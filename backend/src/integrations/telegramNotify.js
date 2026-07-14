const { telegramBotToken, telegramChatId } = require("../config/env");
const { formatFetchFailure } = require("../utils/fetchFailureMessage");

/**
 * Отправляет текстовое уведомление в Telegram (чат из .env).
 * Если токен или chat_id не заданы — только лог, без ошибки (удобно для локальной разработки).
 *
 * @param {string} text — текст сообщения (рекомендуется не более ~3500 символов).
 * @returns {Promise<{ sent: boolean, messageId?: string, skippedReason?: string }>}
 */
async function sendTelegramNotification(text) {
  if (!telegramBotToken || !telegramChatId) {
    console.warn(
      "[telegram] Пропуск отправки: задайте TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID в .env",
    );

    return {
      sent: false,
      skippedReason: "missing_env",
    };
  }

  const url = `https://api.telegram.org/bot${telegramBotToken}/sendMessage`;

  let response;

  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: telegramChatId,
        text,
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(45_000),
    });
  } catch (err) {
    throw new Error(`Telegram: ${formatFetchFailure(err)}`);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.description || `Telegram API error: HTTP ${response.status}`,
    );
  }

  return {
    sent: true,
    messageId: data.result?.message_id != null ? String(data.result.message_id) : undefined,
  };
}

module.exports = {
  sendTelegramNotification,
};
