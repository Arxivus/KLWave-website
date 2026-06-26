const { parseFeedbackFormBody } = require("../models/feedbackForm");
const { parseCalculatorBrief } = require("../models/calculatorBrief");
const { insertLeadWithBrief } = require("../repositories/leadRepository");
const { notifyLeadCreated } = require("../services/notificationService");

/**
 * POST `/api/feedback` — форма обратной связи и заявка с калькулятора.
 */
async function submitFeedback(req, res) {
  const parsed = parseFeedbackFormBody(req.body);

  if (!parsed.ok) {
    res.status(400).json({ errors: parsed.errors });
    return;
  }

  const form = parsed.value;

  /** @type {import("../models/calculatorBrief").CalculatorBrief | null} */
  let calculatorBrief = null;

  if (form.costPayload) {
    const briefParsed = parseCalculatorBrief(form.costPayload);

    if (!briefParsed.ok) {
      res.status(400).json({ errors: briefParsed.errors });
      return;
    }

    calculatorBrief = {
      ...briefParsed.value,
      calculatedCost: form.calculatedCost ?? briefParsed.value.calculatedCost,
    };
  }

  try {
    const ids = await insertLeadWithBrief({
      name: form.name,
      phone: form.phone,
      email: form.email,
      comment: form.comment || null,
      additionally: form.comment || null,
      companyName: "",
      userId: req.auth?.userId ?? null,
      source: calculatorBrief ? "website_calculator" : "website_feedback",
      status: "NEW",
      calculatedCost: form.calculatedCost,
      briefPayload: calculatorBrief
        ? { source: "calculator_json", raw: form.costPayload }
        : null,
      calculatorBrief,
    });

    const integrations = await notifyLeadCreated({
      source: calculatorBrief ? "website_calculator" : "website_feedback",
      contactId: ids.contactId,
      calculatorBriefId: ids.calculatorBriefId,
      user: {
        name: form.name,
        companyName: "",
        phone: form.phone,
        email: form.email,
        additionally: form.comment || "",
      },
      briefPayload: calculatorBrief
        ? { source: "calculator_json", raw: form.costPayload }
        : null,
      calculatorBrief,
      comment: form.comment || null,
    });

    res.status(201).json({
      success: true,
      applicationId: ids.contactId,
      calculatorBriefId: ids.calculatorBriefId,
      message: "Заявка принята",
      integrations: {
        telegramSent: Boolean(integrations.telegram?.sent),
        yougileQueued: Boolean(integrations.yougile?.queued),
      },
    });
  } catch (err) {
    console.error("[submitFeedback]", err);
    res.status(500).json({
      success: false,
      message: "Не удалось сохранить заявку. Попробуйте позже.",
    });
  }
}

module.exports = {
  submitFeedback,
};
