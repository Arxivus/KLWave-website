const { parseLeadSubmissionBody } = require("../models/sendLeadPayload");
const { insertLeadWithBrief } = require("../repositories/leadRepository");
const {
  listApplicationsByUserId,
  findApplicationByIdForUser,
} = require("../repositories/applicationRepository");
const { notifyLeadCreated } = require("../services/notificationService");
const {
  calculateEstimatedCost,
  calculateCostPageTotal,
  loadCoefficientGroups,
} = require("../services/costCalculator");
const { CostCalculationError } = require("../services/costCalculator/errors");

async function listApplications(req, res) {
  const limit = Number(req.query.limit) || 50;
  const offset = Number(req.query.offset) || 0;

  try {
    const { items, total } = await listApplicationsByUserId(req.auth.userId, {
      limit,
      offset,
    });

    res.status(200).json({ items, total, limit, offset });
  } catch (err) {
    console.error("[listApplications]", err);
    res.status(500).json({ errors: ["Failed to load applications"] });
  }
}

async function getApplication(req, res) {
  const applicationId = Number(req.params.id);

  if (!Number.isInteger(applicationId) || applicationId <= 0) {
    res.status(400).json({ errors: ["Invalid application id"] });
    return;
  }

  try {
    const application = await findApplicationByIdForUser(
      req.auth.userId,
      applicationId,
    );

    if (!application) {
      res.status(404).json({ errors: ["Application not found"] });
      return;
    }

    res.status(200).json({ application });
  } catch (err) {
    console.error("[getApplication]", err);
    res.status(500).json({ errors: ["Failed to load application"] });
  }
}

async function createApplication(req, res) {
  const parsed = parseLeadSubmissionBody(req.body);

  if (!parsed.ok) {
    res.status(400).json({ errors: parsed.errors });
    return;
  }

  /** @type {import("../models/calculatorBrief").CalculatorBrief | null} */
  let calculatorBrief = parsed.calculatorBrief;
  let calculatedCost = calculatorBrief?.calculatedCost ?? null;

  if (calculatorBrief && calculatedCost == null) {
    try {
      const coefficientGroups = await loadCoefficientGroups();
      const result = calculateCostPageTotal(
        {
          taskIndex: calculatorBrief.taskIndex,
          selectedOptions: calculatorBrief.selectedOptions,
          quantity: calculatorBrief.quantity,
        },
        coefficientGroups,
      );
      calculatedCost = result.calculatedCost;
      calculatorBrief = { ...calculatorBrief, calculatedCost };
    } catch (err) {
      if (err instanceof CostCalculationError) {
        res.status(400).json({ code: err.code, message: err.message });
        return;
      }
    }
  }

  if (!calculatorBrief && parsed.briefPayload?.source?.startsWith("legacy")) {
    try {
      const coefficientGroups = await loadCoefficientGroups();
      const raw = parsed.briefPayload.raw;

      if (raw && typeof raw === "object" && raw.type) {
        const result = calculateEstimatedCost(
          {
            projectType: raw.type,
            audience: raw.audience || [],
            functions: raw.functions || [],
            deadlines: raw.deadlines,
          },
          coefficientGroups,
        );
        calculatedCost = result.calculatedCost;
      }
    } catch (err) {
      console.error("[createApplication/legacy cost]", err);
    }
  }

  try {
    const ids = await insertLeadWithBrief({
      name: parsed.user.name,
      companyName: parsed.user.companyName,
      phone: parsed.user.phone,
      additionally: parsed.user.additionally ?? "",
      email: req.auth.user.email,
      userId: req.auth.userId,
      source: "website_application",
      status: "NEW",
      calculatedCost,
      briefPayload: parsed.briefPayload,
      calculatorBrief,
    });

    const integrations = await notifyLeadCreated({
      source: "website_application",
      contactId: ids.contactId,
      calculatorBriefId: ids.calculatorBriefId,
      user: { ...parsed.user, email: req.auth.user.email },
      briefPayload: parsed.briefPayload,
      calculatorBrief,
    });

    res.status(201).json({
      success: true,
      applicationId: ids.contactId,
      calculatorBriefId: ids.calculatorBriefId,
      calculatedCost,
      integrations: {
        telegramSent: Boolean(integrations.telegram?.sent),
        yougileQueued: Boolean(integrations.yougile?.queued),
      },
    });
  } catch (err) {
    console.error("[createApplication]", err);
    res.status(500).json({
      success: false,
      message: "Не удалось сохранить заявку. Попробуйте позже.",
    });
  }
}

module.exports = {
  listApplications,
  getApplication,
  createApplication,
};
