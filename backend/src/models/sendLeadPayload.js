const { parseUserBase } = require("./userBase");
const { parseBrief } = require("./brief");
const { parseFrontendBriefArray } = require("./frontendBrief");
const { parseCalculatorBrief } = require("./calculatorBrief");

/**
 * POST `/api/send`: контакт + `calculatorBrief` (новый калькулятор) или legacy `brief`.
 *
 * @param {unknown} input
 * @returns {{
 *   ok: true,
 *   user: import("./userBase").UserBase,
 *   briefPayload: object | null,
 *   calculatorBrief: import("./calculatorBrief").CalculatorBrief | null
 * } | { ok: false, errors: string[] }}
 */
function parseLeadSubmissionBody(input) {
  const base = parseUserBase(input);

  if (!base.ok) {
    return base;
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["Тело запроса должно быть объектом JSON"] };
  }

  /** @type {Record<string, unknown>} */
  const body = input;

  const calculatorRaw =
    body.calculatorBrief ?? body.costJson ?? body.costPayload ?? null;

  if (calculatorRaw !== null && calculatorRaw !== undefined) {
    const parsed = parseCalculatorBrief(calculatorRaw);

    if (!parsed.ok) {
      return parsed;
    }

    return {
      ok: true,
      user: base.value,
      briefPayload: {
        source: "calculator_json",
        raw: calculatorRaw,
      },
      calculatorBrief: parsed.value,
    };
  }

  if (!Object.prototype.hasOwnProperty.call(body, "brief")) {
    return {
      ok: true,
      user: base.value,
      briefPayload: null,
      calculatorBrief: null,
    };
  }

  const briefRaw = body.brief;

  if (briefRaw === null || briefRaw === undefined) {
    return {
      ok: true,
      user: base.value,
      briefPayload: null,
      calculatorBrief: null,
    };
  }

  if (Array.isArray(briefRaw)) {
    const parsed = parseFrontendBriefArray(briefRaw);

    if (!parsed.ok) {
      return parsed;
    }

    return {
      ok: true,
      user: base.value,
      briefPayload: {
        source: "legacy_brief_array",
        raw: briefRaw,
      },
      calculatorBrief: null,
    };
  }

  if (typeof briefRaw === "object" && !Array.isArray(briefRaw)) {
    const parsed = parseBrief(briefRaw);

    if (!parsed.ok) {
      return parsed;
    }

    return {
      ok: true,
      user: base.value,
      briefPayload: {
        source: "legacy_brief_object",
        raw: briefRaw,
      },
      calculatorBrief: null,
    };
  }

  return {
    ok: false,
    errors: [
      "Поле brief должно быть массивом (legacy) или передайте calculatorBrief для нового калькулятора.",
    ],
  };
}

module.exports = {
  parseLeadSubmissionBody,
};
