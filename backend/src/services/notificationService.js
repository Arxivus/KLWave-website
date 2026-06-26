const { sendTelegramNotification } = require("../integrations/telegramNotify");
const { queueLeadForYougile } = require("../integrations/yougileQueue");

/**
 * @param {{
 *   source: string,
 *   user: import("../models/userBase").UserBase & { email?: string },
 *   contactId: number,
 *   calculatorBriefId: number | null,
 *   calculatorBrief: import("../models/calculatorBrief").CalculatorBrief | null,
 *   comment?: string | null
 * }} p
 * @returns {string}
 */
function buildTelegramLeadText(p) {
  const u = p.user;
  const sourceLabel =
    p.source === "website_feedback"
      ? "KL Wave Website (форма обратной связи)"
      : p.source === "website_calculator"
        ? "KL Wave Website (калькулятор)"
        : p.source === "website_application"
          ? "KL Wave Website (личный кабинет)"
          : "KL Wave Mini App";

  const lines = [
    `Новая заявка (${sourceLabel})`,
    `ID в БД: ${p.contactId}`,
    `Имя: ${u.name}`,
  ];

  if (u.companyName) {
    lines.push(`Компания: ${u.companyName}`);
  }

  lines.push(`Телефон: ${u.phone}`);

  if (u.email) {
    lines.push(`Email: ${u.email}`);
  }

  if (p.comment) {
    lines.push(`Комментарий: ${p.comment}`);
  } else if (u.additionally) {
    lines.push(`Дополнительно: ${u.additionally}`);
  }

  if (p.calculatorBrief) {
    const b = p.calculatorBrief;
    lines.push(
      "",
      "Калькулятор:",
      `Задача: ${b.taskIndex}`,
      `Количество: ${b.quantity}`,
      `Опции: ${b.selectedOptions.flat().join(", ") || "—"}`,
    );

    if (b.calculatedCost != null) {
      lines.push(`Оценка: ${b.calculatedCost} ₽`);
    }
  } else if (p.calculatorBriefId == null) {
    lines.push("", "Данные калькулятора не приложены.");
  }

  return lines.filter(Boolean).join("\n");
}

/**
 * @param {{
 *   source: string,
 *   contactId: number,
 *   calculatorBriefId: number | null,
 *   user: import("../models/userBase").UserBase & { email?: string },
 *   briefPayload: object | null,
 *   calculatorBrief: import("../models/calculatorBrief").CalculatorBrief | null,
 *   comment?: string | null
 * }} params
 * @returns {Promise<{ telegram: object, yougile: object | null }>}
 */
async function notifyLeadCreated(params) {
  const notificationText = buildTelegramLeadText(params);

  let telegramResult = { sent: false, skippedReason: "error" };

  try {
    telegramResult = await sendTelegramNotification(notificationText);

    if (telegramResult.sent) {
      console.log("[notifyLeadCreated] Уведомление отправлено в Telegram");
    }
  } catch (telegramErr) {
    console.error("[notifyLeadCreated] Ошибка Telegram:", telegramErr.message);
    telegramResult = { sent: false, error: telegramErr.message };
  }

  let yougileStatus = null;

  try {
    yougileStatus = await queueLeadForYougile({
      contactId: params.contactId,
      briefId: params.calculatorBriefId,
      user: params.user,
      briefPayload: params.briefPayload,
      notificationText,
    });
  } catch (ygErr) {
    console.error("[notifyLeadCreated] Ошибка YouGile:", ygErr.message);
    yougileStatus = { queued: false, crmError: ygErr.message };
  }

  return {
    telegram: telegramResult,
    yougile: yougileStatus,
  };
}

module.exports = {
  buildTelegramLeadText,
  notifyLeadCreated,
};
