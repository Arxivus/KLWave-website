const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

/** Абсолютный путь к `backend/.env` — не зависит от cwd при запуске. */
const backendEnvPath = path.join(__dirname, "..", "..", ".env");
const cwdEnvPath = path.resolve(process.cwd(), ".env");

if (fs.existsSync(backendEnvPath)) {
  dotenv.config({ path: backendEnvPath });
} else {
  dotenv.config({ path: cwdEnvPath });
}

const DEFAULT_TELEGRAM_ORIGINS = [
  "https://web.telegram.org",
  "https://webk.telegram.org",
  "https://webz.telegram.org",
];

/**
 * Разбирает список разрешённых CORS-origin из переменной окружения.
 *
 * @param {string | undefined} value — строка вида `https://a.com,https://b.com`.
 * @returns {string[]} массив origin без пустых значений.
 */
function parseOrigins(value) {
  if (!value) {
    return DEFAULT_TELEGRAM_ORIGINS;
  }

  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

module.exports = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5432/kl_wave_miniapp",
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || "dev-access-secret-change-in-production",
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || "dev-refresh-secret-change-in-production",
  jwtAccessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || "",
  telegramChatId: process.env.TELEGRAM_CHAT_ID || "",
  yougileApiUrl: (process.env.YOUGILE_API_URL || "https://yougile.com").trim(),
  yougileLogin: (process.env.YOUGILE_LOGIN || "").trim(),
  yougilePassword: (process.env.YOUGILE_PASSWORD || "").trim(),
  yougileCompanyId: (process.env.YOUGILE_COMPANY_ID || "").trim(),
  yougileApiKey: (process.env.YOUGILE_API_KEY || "").trim(),
  yougileInboxTaskId: (process.env.YOUGILE_INBOX_TASK_ID || "").trim(),
  yougileCrmColumnId: (process.env.YOUGILE_CRM_COLUMN_ID || "").trim(),
  yougileBoardId: (process.env.YOUGILE_BOARD_ID || "").trim(),
};
