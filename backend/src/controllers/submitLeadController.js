const { parseLeadSubmissionBody } = require("../models/sendLeadPayload");
const { insertLeadWithBrief } = require("../repositories/leadRepository");
const { notifyLeadCreated } = require("../services/notificationService");

/**
 * POST `/api/send` и POST `/sendContacts`.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
async function submitLead(req, res) {
  const parsed = parseLeadSubmissionBody(req.body);

  if (!parsed.ok) {
    res.status(400).json({ errors: parsed.errors });
    return;
  }

  try {
    const ids = await insertLeadWithBrief({
      name: parsed.user.name,
      companyName: parsed.user.companyName,
      phone: parsed.user.phone,
      additionally: parsed.user.additionally ?? "",
      email: typeof req.body?.email === "string" ? req.body.email.trim() : null,
      source: "miniapp",
      status: "NEW",
      calculatedCost: parsed.calculatorBrief?.calculatedCost ?? null,
      briefPayload: parsed.briefPayload,
      calculatorBrief: parsed.calculatorBrief,
    });

    const integrations = await notifyLeadCreated({
      source: "miniapp",
      contactId: ids.contactId,
      calculatorBriefId: ids.calculatorBriefId,
      user: {
        ...parsed.user,
        email: typeof req.body?.email === "string" ? req.body.email.trim() : undefined,
      },
      briefPayload: parsed.briefPayload,
      calculatorBrief: parsed.calculatorBrief,
    });

    res.status(200).json({
      success: true,
      message: "Data sent successfully",
      contactId: ids.contactId,
      calculatorBriefId: ids.calculatorBriefId,
      yougile: integrations.yougile
        ? {
            crmTaskCreated: Boolean(integrations.yougile.crmTaskCreated),
            crmTaskId: integrations.yougile.crmTaskId ?? null,
            crmError: integrations.yougile.crmError ?? null,
            crmSkipped: integrations.yougile.crmSkipped ?? null,
            inboxMessageSent: Boolean(integrations.yougile.yougileMessageSent),
            inboxError: integrations.yougile.inboxError ?? null,
            queued: Boolean(integrations.yougile.queued),
          }
        : null,
    });
  } catch (err) {
    console.error("[submitLead]", err);
    res.status(500).json({
      success: false,
      message: "Не удалось сохранить заявку. Попробуйте позже.",
    });
  }
}

module.exports = {
  submitLead,
};
