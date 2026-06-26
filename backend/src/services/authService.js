const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {
  jwtAccessSecret,
  jwtRefreshSecret,
  jwtAccessExpiresIn,
  jwtRefreshExpiresIn,
} = require("../config/env");
const {
  findUserByEmail,
  findUserById,
  createUser,
  saveRefreshToken,
  findRefreshToken,
  deleteRefreshToken,
} = require("../repositories/userRepository");
const { attachAnonymousLeadsToUserByEmail } = require("../repositories/leadRepository");

/** Соль для bcrypt — число раундов хеширования пароля. */
const BCRYPT_ROUNDS = 10;

/**
 * Хеширует пароль для хранения в `users.password_hash`.
 *
 * @param {string} password — открытый пароль.
 * @returns {Promise<string>} bcrypt-хеш.
 */
async function hashPassword(password) {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

/**
 * Сравнивает открытый пароль с сохранённым хешем.
 *
 * @param {string} password — введённый пароль.
 * @param {string} passwordHash — значение из БД.
 * @returns {Promise<boolean>} true, если пароль совпадает.
 */
async function verifyPassword(password, passwordHash) {
  return bcrypt.compare(password, passwordHash);
}

/**
 * Создаёт короткоживущий JWT access token.
 *
 * @param {{ userId: number, role: string }} payload — данные для подписи.
 * @returns {string} подписанный JWT.
 */
function signAccessToken(payload) {
  return jwt.sign(payload, jwtAccessSecret, { expiresIn: jwtAccessExpiresIn });
}

/**
 * Создаёт refresh token (случайная строка), сохраняет его хеш в БД.
 *
 * @param {number} userId — id пользователя.
 * @returns {Promise<{ refreshToken: string, expiresAt: Date }>}
 */
async function issueRefreshToken(userId) {
  /** Сырой refresh token, который получает клиент. */
  const refreshToken = crypto.randomBytes(48).toString("hex");
  /** Хеш для безопасного хранения в PostgreSQL. */
  const tokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

  const expiresAt = new Date();
  const match = /^(\d+)([dhms])$/.exec(jwtRefreshExpiresIn);
  const amount = match ? Number(match[1]) : 7;
  const unit = match ? match[2] : "d";

  if (unit === "d") {
    expiresAt.setDate(expiresAt.getDate() + amount);
  } else if (unit === "h") {
    expiresAt.setHours(expiresAt.getHours() + amount);
  } else if (unit === "m") {
    expiresAt.setMinutes(expiresAt.getMinutes() + amount);
  } else {
    expiresAt.setSeconds(expiresAt.getSeconds() + amount);
  }

  await saveRefreshToken(userId, tokenHash, expiresAt);

  return { refreshToken, expiresAt };
}

/**
 * Регистрирует нового пользователя с ролью USER.
 *
 * @param {{ email: string, password: string, name?: string | null }} params
 * @returns {Promise<{ user: import("../models/user").UserPublic, accessToken: string, refreshToken: string }>}
 * @throws {Error} с code `EMAIL_EXISTS`, если email занят.
 */
async function registerUser(params) {
  const existing = await findUserByEmail(params.email);

  if (existing) {
    const err = new Error("Email already registered");
    err.code = "EMAIL_EXISTS";
    throw err;
  }

  const passwordHash = await hashPassword(params.password);
  const userRow = await createUser({
    email: params.email,
    passwordHash,
    name: params.name ?? null,
    role: "USER",
  });

  await attachAnonymousLeadsToUserByEmail({
    userId: Number(userRow.id),
    email: params.email,
  });

  const accessToken = signAccessToken({ userId: userRow.id, role: userRow.role });
  const { refreshToken } = await issueRefreshToken(userRow.id);

  const { userRowToPublic } = require("../models/user");

  return {
    user: userRowToPublic(userRow),
    accessToken,
    refreshToken,
  };
}

/**
 * Авторизует пользователя по email и паролю.
 *
 * @param {{ email: string, password: string }} params
 * @returns {Promise<{ user: import("../models/user").UserPublic, accessToken: string, refreshToken: string }>}
 * @throws {Error} с code `INVALID_CREDENTIALS`, если пара неверна.
 */
async function loginUser(params) {
  const userRow = await findUserByEmail(params.email);

  if (!userRow) {
    const err = new Error("Invalid credentials");
    err.code = "INVALID_CREDENTIALS";
    throw err;
  }

  const valid = await verifyPassword(params.password, String(userRow.password_hash));

  if (!valid) {
    const err = new Error("Invalid credentials");
    err.code = "INVALID_CREDENTIALS";
    throw err;
  }

  const accessToken = signAccessToken({
    userId: Number(userRow.id),
    role: String(userRow.role),
  });
  const { refreshToken } = await issueRefreshToken(Number(userRow.id));

  const { userRowToPublic } = require("../models/user");

  return {
    user: userRowToPublic(userRow),
    accessToken,
    refreshToken,
  };
}

/**
 * Обновляет access token по действующему refresh token.
 *
 * @param {string} refreshToken — сырой refresh token от клиента.
 * @returns {Promise<{ accessToken: string, refreshToken: string, user: import("../models/user").UserPublic }>}
 * @throws {Error} с code `INVALID_REFRESH`, если токен недействителен.
 */
async function refreshAccessToken(refreshToken) {
  const tokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");
  const stored = await findRefreshToken(tokenHash);

  if (!stored || new Date(stored.expires_at) < new Date()) {
    if (stored) {
      await deleteRefreshToken(tokenHash);
    }

    const err = new Error("Invalid or expired refresh token");
    err.code = "INVALID_REFRESH";
    throw err;
  }

  const userRow = await findUserById(Number(stored.user_id));

  if (!userRow) {
    await deleteRefreshToken(tokenHash);
    const err = new Error("Invalid or expired refresh token");
    err.code = "INVALID_REFRESH";
    throw err;
  }

  await deleteRefreshToken(tokenHash);

  const accessToken = signAccessToken({
    userId: Number(userRow.id),
    role: String(userRow.role),
  });
  const { refreshToken: newRefreshToken } = await issueRefreshToken(Number(userRow.id));

  const { userRowToPublic } = require("../models/user");

  return {
    accessToken,
    refreshToken: newRefreshToken,
    user: userRowToPublic(userRow),
  };
}

/**
 * Отзывает refresh token (logout).
 *
 * @param {string} refreshToken — сырой refresh token.
 * @returns {Promise<void>}
 */
async function revokeRefreshToken(refreshToken) {
  const tokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");
  await deleteRefreshToken(tokenHash);
}

/**
 * Верифицирует access JWT и возвращает payload.
 *
 * @param {string} token — Bearer access token.
 * @returns {{ userId: number, role: string }}
 * @throws {import("jsonwebtoken").JsonWebTokenError | import("jsonwebtoken").TokenExpiredError}
 */
function verifyAccessToken(token) {
  const payload = jwt.verify(token, jwtAccessSecret);

  if (!payload || typeof payload !== "object") {
    throw new jwt.JsonWebTokenError("Invalid token payload");
  }

  return {
    userId: Number(payload.userId),
    role: String(payload.role),
  };
}

module.exports = {
  registerUser,
  loginUser,
  refreshAccessToken,
  revokeRefreshToken,
  verifyAccessToken,
  hashPassword,
};
