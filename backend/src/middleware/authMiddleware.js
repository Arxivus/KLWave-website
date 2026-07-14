const { verifyAccessToken } = require("../services/authService");
const { findUserById } = require("../repositories/userRepository");
const { userRowToPublic } = require("../models/user");

/**
 * Middleware JWT-авторизации: читает Bearer token и кладёт пользователя в `req.user`.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
async function requireAuth(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).json({ errors: ["Authorization header with Bearer token is required"] });
    return;
  }

  /** Access JWT без префикса Bearer. */
  const token = header.slice("Bearer ".length).trim();

  try {
    const payload = verifyAccessToken(token);
    const userRow = await findUserById(payload.userId);

    if (!userRow) {
      res.status(401).json({ errors: ["User not found"] });
      return;
    }

    req.auth = {
      userId: payload.userId,
      role: payload.role,
      user: userRowToPublic(userRow),
    };

    next();
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid token";
    res.status(401).json({ errors: [message] });
  }
}

/**
 * Опциональная авторизация: если Bearer есть — заполняет `req.auth`, иначе пропускает.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
async function optionalAuth(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    next();
    return;
  }

  const token = header.slice("Bearer ".length).trim();

  try {
    const payload = verifyAccessToken(token);
    const userRow = await findUserById(payload.userId);

    if (userRow) {
      req.auth = {
        userId: payload.userId,
        role: payload.role,
        user: userRowToPublic(userRow),
      };
    }
  } catch {
    // Игнорируем невалидный токен — эндпоинт может работать как публичный.
  }

  next();
}

module.exports = {
  requireAuth,
  optionalAuth,
};
