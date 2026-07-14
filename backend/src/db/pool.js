const { Pool } = require("pg");
const { databaseUrl } = require("../config/env");

/** Пул соединений PostgreSQL — общая БД для сайта и Telegram Mini App. */
const pool = new Pool({
  connectionString: databaseUrl,
});

/**
 * Проверяет доступность PostgreSQL (используется в `/health`).
 *
 * @returns {Promise<void>} завершается успешно, если БД отвечает.
 * @throws {Error} при ошибке подключения или запроса.
 */
async function checkDbConnection() {
  const client = await pool.connect();

  try {
    await client.query("SELECT 1");
  } finally {
    client.release();
  }
}

module.exports = {
  pool,
  checkDbConnection,
};
