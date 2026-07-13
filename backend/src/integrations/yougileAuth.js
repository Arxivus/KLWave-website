const {
  yougileApiUrl,
  yougileLogin,
  yougilePassword,
  yougileCompanyId,
  yougileApiKey,
} = require("../config/env");

/** Кэш ключа в памяти процесса (если получен через login/password). */
let cachedApiKey = yougileApiKey || null;

/**
 * Базовый URL API без завершающего слэша.
 * @returns {string}
 */
function getYougileBaseUrl() {
  let base = (yougileApiUrl || "https://yougile.com").trim();

  if (base && !/^https?:\/\//i.test(base)) {
    base = `https://${base}`;
  }

  return base.replace(/\/$/, "");
}

/**
 * @param {string} label
 * @param {string} url
 * @param {Response} response
 * @param {string} text
 * @param {unknown} data
 * @returns {never}
 */
function throwYougileHttpError(label, url, response, text, data) {
  const base = getYougileBaseUrl();
  const bodySnippet =
    typeof data === "object" && data !== null
      ? JSON.stringify(data)
      : (text || "").slice(0, 800);

  let msg = `${label} HTTP ${response.status} ${response.statusText || ""}\nURL: ${url}\n${bodySnippet || "(пустое тело)"}`;

  if (response.status >= 500 && base === "https://yougile.com") {
    msg +=
      "\n\nЕсли вы входите через ru.yougile.com, задайте в .env: YOUGILE_API_URL=https://ru.yougile.com";
  }

  throw new Error(msg);
}

/**
 * Список компаний аккаунта (чтобы взять UUID для YOUGILE_COMPANY_ID).
 * См. раздел «Получите ID компании» в доке: https://ru.yougile.com/api-v2#/operations/AuthKeyController_companiesList
 *
 * @returns {Promise<Array<{ id: string, name?: string, [key: string]: unknown }>>}
 */
async function fetchYougileCompaniesList() {
  if (!yougileLogin || !yougilePassword) {
    throw new Error("Задайте YOUGILE_LOGIN и YOUGILE_PASSWORD в .env");
  }

  const url = `${getYougileBaseUrl()}/api-v2/auth/companies`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      login: yougileLogin,
      password: yougilePassword,
    }),
  });

  const text = await response.text();
  let data;

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`YouGile companies: ответ не JSON (${response.status}): ${text}`);
  }

  if (!response.ok) {
    throwYougileHttpError("YouGile companies", url, response, text, data);
  }

  /** Ответ может быть массивом или { content: [...] } — нормализуем. */
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data.content)) {
    return data.content;
  }

  if (Array.isArray(data.companies)) {
    return data.companies;
  }

  if (Array.isArray(data.list)) {
    return data.list;
  }

  return [];
}

/**
 * Запрашивает API-ключ для конкретной компании (переопределяет companyId на время запроса).
 *
 * @param {string} companyId — UUID компании из списка companies или навигатора.
 * @returns {Promise<string>}
 */
async function fetchYougileApiKeyForCompany(companyId) {
  if (!yougileLogin || !yougilePassword) {
    throw new Error("Задайте YOUGILE_LOGIN и YOUGILE_PASSWORD в .env");
  }

  const url = `${getYougileBaseUrl()}/api-v2/auth/keys`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      login: yougileLogin,
      password: yougilePassword,
      companyId,
    }),
  });

  const text = await response.text();
  let data;

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`YouGile auth: ответ не JSON (${response.status}): ${text}`);
  }

  if (!response.ok) {
    throwYougileHttpError("YouGile auth/keys", url, response, text, data);
  }

  if (!data.key || typeof data.key !== "string") {
    throw new Error("YouGile auth: в ответе нет поля key");
  }

  return data.key;
}

/**
 * Запрашивает API-ключ YouGile для компании из .env (YOUGILE_COMPANY_ID).
 * @returns {Promise<string>}
 */
async function fetchYougileApiKey() {
  if (!yougileLogin || !yougilePassword || !yougileCompanyId) {
    throw new Error(
      "Задайте YOUGILE_LOGIN, YOUGILE_PASSWORD и YOUGILE_COMPANY_ID в .env (или YOUGILE_API_KEY напрямую).",
    );
  }

  const key = await fetchYougileApiKeyForCompany(yougileCompanyId);

  cachedApiKey = key;
  console.log("[yougile/auth] API-ключ получен (сохраните в YOUGILE_API_KEY в .env).");

  return key;
}

/**
 * Возвращает API-ключ: из .env (YOUGILE_API_KEY) или запросом auth/keys.
 * @param {{ forceRefresh?: boolean }} [options]
 * @returns {Promise<string | null>} null, если учётные данные не заданы.
 */
async function getYougileApiKey(options = {}) {
  if (!options.forceRefresh && cachedApiKey) {
    return cachedApiKey;
  }

  if (yougileApiKey && !options.forceRefresh) {
    cachedApiKey = yougileApiKey;
    return cachedApiKey;
  }

  if (!yougileLogin || !yougilePassword || !yougileCompanyId) {
    return null;
  }

  return fetchYougileApiKey();
}

/**
 * Заголовки для авторизованных запросов к YouGile API v2.
 * @returns {Promise<Record<string, string>>}
 */
async function getYougileAuthHeaders() {
  const key = await getYougileApiKey();

  if (!key) {
    throw new Error("YouGile API-ключ недоступен — проверьте .env");
  }

  return {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  };
}

module.exports = {
  getYougileBaseUrl,
  fetchYougileApiKey,
  fetchYougileCompaniesList,
  fetchYougileApiKeyForCompany,
  getYougileApiKey,
  getYougileAuthHeaders,
};
