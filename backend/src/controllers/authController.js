const { parseRegisterBody, parseLoginBody } = require("../models/user");
const {
  registerUser,
  loginUser,
  refreshAccessToken,
  revokeRefreshToken,
} = require("../services/authService");

/**
 * POST `/api/auth/register` — регистрация пользователя личного кабинета.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
async function register(req, res) {
  const parsed = parseRegisterBody(req.body);

  if (!parsed.ok) {
    res.status(400).json({ errors: parsed.errors });
    return;
  }

  try {
    const result = await registerUser(parsed.value);

    res.status(201).json({
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  } catch (err) {
    if (err instanceof Error && err.code === "EMAIL_EXISTS") {
      res.status(409).json({ errors: ["Email already registered"] });
      return;
    }

    console.error("[register]", err);
    res.status(500).json({ errors: ["Registration failed"] });
  }
}

/**
 * POST `/api/auth/login` — вход по email и паролю.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
async function login(req, res) {
  const parsed = parseLoginBody(req.body);

  if (!parsed.ok) {
    res.status(400).json({ errors: parsed.errors });
    return;
  }

  try {
    const result = await loginUser(parsed.value);

    res.status(200).json({
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  } catch (err) {
    if (err instanceof Error && err.code === "INVALID_CREDENTIALS") {
      res.status(401).json({ errors: ["Invalid email or password"] });
      return;
    }

    console.error("[login]", err);
    res.status(500).json({ errors: ["Login failed"] });
  }
}

/**
 * POST `/api/auth/refresh` — обновление access token по refresh token.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
async function refresh(req, res) {
  const refreshToken =
    typeof req.body?.refreshToken === "string" ? req.body.refreshToken.trim() : "";

  if (!refreshToken) {
    res.status(400).json({ errors: ["refreshToken is required"] });
    return;
  }

  try {
    const result = await refreshAccessToken(refreshToken);

    res.status(200).json({
      user: result.user,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    });
  } catch (err) {
    if (err instanceof Error && err.code === "INVALID_REFRESH") {
      res.status(401).json({ errors: ["Invalid or expired refresh token"] });
      return;
    }

    console.error("[refresh]", err);
    res.status(500).json({ errors: ["Token refresh failed"] });
  }
}

/**
 * POST `/api/auth/logout` — отзыв refresh token.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
async function logout(req, res) {
  const refreshToken =
    typeof req.body?.refreshToken === "string" ? req.body.refreshToken.trim() : "";

  if (refreshToken) {
    await revokeRefreshToken(refreshToken);
  }

  res.status(200).json({ success: true });
}

module.exports = {
  register,
  login,
  refresh,
  logout,
};
