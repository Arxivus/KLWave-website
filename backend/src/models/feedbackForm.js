const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * @typedef {object} FeedbackFormPayload
 * @property {string} name — ФИО отправителя.
 * @property {string} phone — контактный телефон.
 * @property {string} email — электронная почта.
 * @property {string} [comment] — необязательный комментарий.
 */

/**
 * Валидирует тело формы обратной связи с сайта.
 *
 * @param {unknown} input — JSON-тело POST `/api/feedback`.
 * @returns {{ ok: true, value: FeedbackFormPayload } | { ok: false, errors: string[] }}
 */
function parseFeedbackFormBody(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["body must be an object"] };
  }

  /** @type {Record<string, unknown>} */
  const obj = input;

  if (typeof obj.name !== "string" || !obj.name.trim()) {
    errors.push("name must be a non-empty string");
  }

  if (typeof obj.phone !== "string" || !obj.phone.trim()) {
    errors.push("phone must be a non-empty string");
  }

  if (typeof obj.email !== "string" || !EMAIL_RE.test(obj.email.trim())) {
    errors.push("email must be a valid email address");
  }

  let comment = "";

  if (obj.comment !== undefined && obj.comment !== null) {
    if (typeof obj.comment !== "string") {
      errors.push("comment must be a string when provided");
    } else {
      comment = obj.comment.trim();
    }
  }

  let calculatedCost = null;

  if (obj.calculatedCost !== undefined && obj.calculatedCost !== null) {
    const n = Number(obj.calculatedCost);
    if (!Number.isFinite(n) || n < 0) {
      errors.push("calculatedCost must be a non-negative number");
    } else {
      calculatedCost = Math.round(n);
    }
  }

  /** @type {object | null} */
  let costPayload = null;

  if (obj.costPayload !== undefined && obj.costPayload !== null) {
    if (typeof obj.costPayload !== "object" || Array.isArray(obj.costPayload)) {
      errors.push("costPayload must be an object when provided");
    } else {
      costPayload = obj.costPayload;
    }
  }

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      name: obj.name.trim(),
      phone: obj.phone.trim(),
      email: obj.email.trim().toLowerCase(),
      comment,
      calculatedCost,
      costPayload,
    },
  };
}

module.exports = {
  parseFeedbackFormBody,
};
