const { pool } = require("../db/pool");

/**
 * Находит пользователя по email.
 *
 * @param {string} email — нормализованный email.
 * @returns {Promise<Record<string, unknown> | null>} строка users или null.
 */
async function findUserByEmail(email) {
  const result = await pool.query(
    `SELECT id, email, password_hash, role, telegram_id, name, phone, company_name, created_at, updated_at
     FROM users WHERE email = $1`,
    [email],
  );

  return result.rows[0] ?? null;
}

/**
 * Находит пользователя по id.
 *
 * @param {number} userId — первичный ключ users.
 * @returns {Promise<Record<string, unknown> | null>}
 */
async function findUserById(userId) {
  const result = await pool.query(
    `SELECT id, email, password_hash, role, telegram_id, name, phone, company_name, created_at, updated_at
     FROM users WHERE id = $1`,
    [userId],
  );

  return result.rows[0] ?? null;
}

/**
 * Создаёт нового пользователя.
 *
 * @param {{
 *   email: string,
 *   passwordHash: string,
 *   role: string,
 *   name?: string | null,
 *   phone?: string | null,
 *   companyName?: string | null,
 *   telegramId?: number | null
 * }} params
 * @returns {Promise<Record<string, unknown>>} созданная строка users.
 */
async function createUser(params) {
  const result = await pool.query(
    `INSERT INTO users (email, password_hash, role, name, phone, company_name, telegram_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, email, password_hash, role, telegram_id, name, phone, company_name, created_at, updated_at`,
    [
      params.email,
      params.passwordHash,
      params.role,
      params.name ?? null,
      params.phone ?? null,
      params.companyName ?? null,
      params.telegramId ?? null,
    ],
  );

  return result.rows[0];
}

/**
 * Обновляет поля профиля пользователя.
 *
 * @param {number} userId — id пользователя.
 * @param {{ name?: string, phone?: string, companyName?: string, telegramId?: number | null }} patch
 * @returns {Promise<Record<string, unknown> | null>} обновлённая строка или null.
 */
async function updateUserProfile(userId, patch) {
  const fields = [];
  const values = [];
  let idx = 1;

  if (patch.name !== undefined) {
    fields.push(`name = $${idx}`);
    values.push(patch.name);
    idx += 1;
  }

  if (patch.phone !== undefined) {
    fields.push(`phone = $${idx}`);
    values.push(patch.phone);
    idx += 1;
  }

  if (patch.companyName !== undefined) {
    fields.push(`company_name = $${idx}`);
    values.push(patch.companyName);
    idx += 1;
  }

  if (patch.telegramId !== undefined) {
    fields.push(`telegram_id = $${idx}`);
    values.push(patch.telegramId);
    idx += 1;
  }

  if (!fields.length) {
    return findUserById(userId);
  }

  fields.push(`updated_at = now()`);
  values.push(userId);

  const result = await pool.query(
    `UPDATE users SET ${fields.join(", ")}
     WHERE id = $${idx}
     RETURNING id, email, password_hash, role, telegram_id, name, phone, company_name, created_at, updated_at`,
    values,
  );

  return result.rows[0] ?? null;
}

/**
 * Сохраняет хеш refresh token в БД.
 *
 * @param {number} userId — владелец токена.
 * @param {string} tokenHash — SHA-256 хеш refresh token.
 * @param {Date} expiresAt — срок действия.
 * @returns {Promise<void>}
 */
async function saveRefreshToken(userId, tokenHash, expiresAt) {
  await pool.query(
    `INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
     VALUES ($1, $2, $3)`,
    [userId, tokenHash, expiresAt],
  );
}

/**
 * Ищет refresh token по хешу.
 *
 * @param {string} tokenHash — SHA-256 хеш.
 * @returns {Promise<Record<string, unknown> | null>}
 */
async function findRefreshToken(tokenHash) {
  const result = await pool.query(
    `SELECT id, user_id, token_hash, expires_at FROM refresh_tokens WHERE token_hash = $1`,
    [tokenHash],
  );

  return result.rows[0] ?? null;
}

/**
 * Удаляет refresh token (logout / ротация).
 *
 * @param {string} tokenHash — SHA-256 хеш refresh token.
 * @returns {Promise<void>}
 */
async function deleteRefreshToken(tokenHash) {
  await pool.query(`DELETE FROM refresh_tokens WHERE token_hash = $1`, [tokenHash]);
}

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  updateUserProfile,
  saveRefreshToken,
  findRefreshToken,
  deleteRefreshToken,
};
