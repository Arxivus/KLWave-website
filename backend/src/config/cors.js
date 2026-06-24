const cors = require("cors");
const { corsOrigins, nodeEnv } = require("./env");

/**
 * Проверяет, является ли origin локальным dev-сервером (Vite и т.п.).
 *
 * @param {string} origin — значение заголовка Origin.
 * @returns {boolean} true для localhost и 127.0.0.1.
 */
function isLocalDevOrigin(origin) {
  try {
    const { hostname } = new URL(origin);
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

/**
 * Собирает middleware CORS с учётом whitelist и dev-исключений.
 *
 * @returns {import("cors").CorsOptions} настроенный CORS middleware.
 */
function buildCors() {
  return cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, true);
        return;
      }

      if (corsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      if (nodeEnv === "development" && isLocalDevOrigin(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("CORS origin is not allowed"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Telegram-Init-Data"],
  });
}

module.exports = { buildCors };
