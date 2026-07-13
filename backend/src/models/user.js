/** Допустимые роли пользователя в экосистеме KL Wave. */
const USER_ROLES = ["USER", "COMPANY_ADMIN", "KLWAVE_EMPLOYEE"];

/**
 * @typedef {object} User
 * @property {number} id
 * @property {string} email
 * @property {string} passwordHash
 * @property {"USER" | "COMPANY_ADMIN" | "KLWAVE_EMPLOYEE"} role
 * @property {number | null} [telegramId]
 * @property {string | null} [name]
 * @property {string | null} [phone]
 * @property {string | null} [companyName]
 * @property {Date} createdAt
 * @property {Date} [updatedAt]
 */

/**
 * @typedef {object} UserPublic
 * @property {number} id
 * @property {string} email
 * @property {"USER" | "COMPANY_ADMIN" | "KLWAVE_EMPLOYEE"} role
 * @property {number | null} telegramId
 * @property {string | null} name
 * @property {string | null} phone
 * @property {string | null} companyName
 * @property {string} createdAt
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Валидирует тело запроса регистрации.
 *
 * @param {unknown} input — JSON-тело POST `/api/auth/register`.
 * @returns {{ ok: true, value: { email: string, password: string, name?: string } } | { ok: false, errors: string[] }}
 */
function parseRegisterBody(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["body must be an object"] };
  }

  /** @type {Record<string, unknown>} */
  const obj = input;

  if (typeof obj.email !== "string" || !EMAIL_RE.test(obj.email.trim())) {
    errors.push("email must be a valid email address");
  }

  if (typeof obj.password !== "string" || obj.password.length < 8) {
    errors.push("password must be at least 8 characters");
  }

  let name = null;

  if (obj.name !== undefined && obj.name !== null) {
    if (typeof obj.name !== "string" || !obj.name.trim()) {
      errors.push("name must be a non-empty string when provided");
    } else {
      name = obj.name.trim();
    }
  }

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      email: obj.email.trim().toLowerCase(),
      password: obj.password,
      name,
    },
  };
}

/**
 * Валидирует тело запроса входа.
 *
 * @param {unknown} input — JSON-тело POST `/api/auth/login`.
 * @returns {{ ok: true, value: { email: string, password: string } } | { ok: false, errors: string[] }}
 */
function parseLoginBody(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["body must be an object"] };
  }

  /** @type {Record<string, unknown>} */
  const obj = input;

  if (typeof obj.email !== "string" || !EMAIL_RE.test(obj.email.trim())) {
    errors.push("email must be a valid email address");
  }

  if (typeof obj.password !== "string" || !obj.password) {
    errors.push("password is required");
  }

  if (errors.length) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    value: {
      email: obj.email.trim().toLowerCase(),
      password: obj.password,
    },
  };
}

/**
 * Валидирует тело запроса обновления профиля.
 *
 * @param {unknown} input — JSON-тело PATCH `/api/profile`.
 * @returns {{
 *   ok: true,
 *   value: { name?: string, phone?: string, companyName?: string, telegramId?: number | null }
 * } | { ok: false, errors: string[] }}
 */
function parseProfilePatchBody(input) {
  const errors = [];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["body must be an object"] };
  }

  /** @type {Record<string, unknown>} */
  const obj = input;
  /** @type {{ name?: string, phone?: string, companyName?: string, telegramId?: number | null }} */
  const value = {};

  if (Object.prototype.hasOwnProperty.call(obj, "name")) {
    if (typeof obj.name !== "string" || !obj.name.trim()) {
      errors.push("name must be a non-empty string");
    } else {
      value.name = obj.name.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(obj, "phone")) {
    if (typeof obj.phone !== "string") {
      errors.push("phone must be a string");
    } else {
      value.phone = obj.phone.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(obj, "companyName")) {
    if (typeof obj.companyName !== "string") {
      errors.push("companyName must be a string");
    } else {
      value.companyName = obj.companyName.trim();
    }
  }

  if (Object.prototype.hasOwnProperty.call(obj, "telegramId")) {
    if (obj.telegramId === null) {
      value.telegramId = null;
    } else if (typeof obj.telegramId === "number" && Number.isInteger(obj.telegramId)) {
      value.telegramId = obj.telegramId;
    } else if (typeof obj.telegramId === "string" && /^\d+$/.test(obj.telegramId)) {
      value.telegramId = Number(obj.telegramId);
    } else {
      errors.push("telegramId must be an integer or null");
    }
  }

  if (errors.length) {
    return { ok: false, errors };
  }

  if (!Object.keys(value).length) {
    return { ok: false, errors: ["at least one field must be provided"] };
  }

  return { ok: true, value };
}

/**
 * Преобразует строку БД в публичный объект пользователя (без password_hash).
 *
 * @param {Record<string, unknown>} row — строка из таблицы `users`.
 * @returns {UserPublic}
 */
function userRowToPublic(row) {
  return {
    id: Number(row.id),
    email: String(row.email),
    role: /** @type {UserPublic["role"]} */ (String(row.role)),
    telegramId: row.telegram_id != null ? Number(row.telegram_id) : null,
    name: row.name != null ? String(row.name) : null,
    phone: row.phone != null ? String(row.phone) : null,
    companyName: row.company_name != null ? String(row.company_name) : null,
    createdAt: row.created_at instanceof Date
      ? row.created_at.toISOString()
      : String(row.created_at),
  };
}

module.exports = {
  USER_ROLES,
  parseRegisterBody,
  parseLoginBody,
  parseProfilePatchBody,
  userRowToPublic,
};
