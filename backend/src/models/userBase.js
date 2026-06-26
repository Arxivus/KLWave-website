/**
 * OpenAPI schema: UserBase
 * @typedef {object} UserBase
 * @property {string} name
 * @property {string} companyName
 * @property {string} phone
 * @property {string} [additionally]
 */

/**
 * @typedef {object} UserBaseRow
 * @property {number} id
 * @property {string} name
 * @property {string} company_name
 * @property {string} phone
 * @property {string | null} [additionally]
 * @property {number | null} [brief_id]
 * @property {Date} [created_at]
 */

/**
 * @param {unknown} input
 * @returns {{ ok: true, value: UserBase } | { ok: false, errors: string[] }}
 */
function parseUserBase(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["body must be an object"] };
  }

  /** @type {Record<string, unknown>} */
  const obj = input;

  if (typeof obj.name !== "string" || !obj.name.trim()) {
    errors.push("name must be a non-empty string");
  }

  if (typeof obj.companyName !== "string" || !obj.companyName.trim()) {
    errors.push("companyName must be a non-empty string");
  }

  if (typeof obj.phone !== "string" || !obj.phone.trim()) {
    errors.push("phone must be a non-empty string");
  }

  if (errors.length) {
    return { ok: false, errors };
  }

  let additionally = "";

  if (obj.additionally !== undefined && obj.additionally !== null) {
    if (typeof obj.additionally !== "string") {
      errors.push("additionally must be a string when provided");
    } else {
      additionally = obj.additionally;
    }
  }

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      name: obj.name.trim(),
      companyName: obj.companyName.trim(),
      phone: obj.phone.trim(),
      additionally,
    },
  };
}

/**
 * @param {UserBase} user
 * @returns {{ name: string, company_name: string, phone: string, additionally: string | null }}
 */
function userBaseToInsertRow(user) {
  return {
    name: user.name,
    company_name: user.companyName,
    phone: user.phone,
    additionally: user.additionally === "" ? null : user.additionally,
  };
}

/**
 * @param {UserBaseRow} row
 * @returns {UserBase}
 */
function userBaseRowToApi(row) {
  return {
    name: row.name,
    companyName: row.company_name,
    phone: row.phone,
    additionally: row.additionally ?? "",
  };
}

module.exports = {
  parseUserBase,
  userBaseToInsertRow,
  userBaseRowToApi,
};
