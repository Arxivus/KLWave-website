const { getYougileApiKey, getYougileBaseUrl } = require("./yougileAuth");
const { formatFetchFailure } = require("../utils/fetchFailureMessage");

function getCrmColumnId() {
  return require("../config/env").yougileCrmColumnId;
}

/**
 * @param {import("../models/userBase").UserBase} user
 * @returns {string}
 */
function buildLeadTaskTitle(user) {
  const name = (user.name || "").trim() || "Без имени";
  const phone = (user.phone || "").trim();
  const company = (user.companyName || "").trim();
  const parts = [name];
  if (company) parts.push(company);
  if (phone) parts.push(phone);
  const title = `Заявка KL Wave: ${parts.join(" · ")}`;
  return title.length > 500 ? `${title.slice(0, 497)}…` : title;
}

/**
 * Создаёт задачу в указанной колонке YouGile (воронка / доска CRM).
 * Id колонки: навигатор объектов в YouGile (Ctrl+Alt+Q) → колонка доски.
 *
 * @param {{
 *   user: import("../models/userBase").UserBase,
 *   description: string,
 *   contactId: number
 * }} p
 * @returns {Promise<{ created: true, taskId: string } | { created: false, skippedReason: string }>}
 */
async function createYougileLeadTask(p) {
  const yougileCrmColumnId = getCrmColumnId();

  if (!yougileCrmColumnId) {
    return { created: false, skippedReason: "missing_crm_column_id" };
  }

  const apiKey = await getYougileApiKey();

  if (!apiKey) {
    throw new Error("YouGile API-ключ не настроен (YOUGILE_API_KEY)");
  }

  const url = `${getYougileBaseUrl()}/api-v2/tasks`;
  const title = buildLeadTaskTitle(p.user);
  const rawDesc = String(p.description ?? "").trim();
  const description = [
    rawDesc.length > 12000 ? `${rawDesc.slice(0, 12000)}\n…(обрезано)` : rawDesc,
    "",
    `contact_submissions.id: ${p.contactId}`,
  ]
    .filter(Boolean)
    .join("\n");

  let response;

  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        title,
        columnId: yougileCrmColumnId.trim(),
        description,
      deal: {},
      }),
      signal: AbortSignal.timeout(45_000),
    });
  } catch (err) {
    throw new Error(`YouGile CRM: ${formatFetchFailure(err)}`);
  }

  const bodyText = await response.text();
  let data;

  try {
    data = bodyText ? JSON.parse(bodyText) : {};
  } catch {
    throw new Error(`YouGile CRM: ответ не JSON (${response.status}): ${bodyText.slice(0, 400)}`);
  }

  if (!response.ok) {
    const detail =
      typeof data === "object" && data !== null
        ? JSON.stringify(data)
        : bodyText.slice(0, 800);
    throw new Error(`YouGile CRM HTTP ${response.status} ${url}\n${detail}`);
  }

  const taskId =
    data && typeof data.id === "string"
      ? data.id
      : data && data.content && typeof data.content.id === "string"
        ? data.content.id
        : null;

  if (!taskId) {
    throw new Error(`YouGile CRM: в ответе нет id задачи: ${bodyText.slice(0, 400)}`);
  }

  return { created: true, taskId };
}

module.exports = {
  buildLeadTaskTitle,
  createYougileLeadTask,
};
