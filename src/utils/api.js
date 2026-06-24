import {
    clearAuthSession,
    getAccessToken,
    getRefreshToken,
    getStoredUser,
    saveAuthSession,
    saveStoredUser,
} from "./authStorage";

/** Базовый URL API; в dev пустой — запросы через proxy Vite на backend. */
export const API_BASE = import.meta.env.VITE_API_URL ?? "";

const AUTH_REFRESH_PATH = "/api/auth/refresh";

/** @type {Promise<string> | null} */
let refreshInFlight = null;

/**
 * Обновляет access token по refresh token (один запрос при параллельных 401).
 *
 * @returns {Promise<string>}
 */
async function refreshAccessToken() {
    if (refreshInFlight) {
        return refreshInFlight;
    }

    const refreshToken = getRefreshToken();

    if (!refreshToken) {
        throw new Error("No refresh token");
    }

    refreshInFlight = (async () => {
        const response = await fetch(`${API_BASE}${AUTH_REFRESH_PATH}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken }),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(
                data.message ||
                    (Array.isArray(data.errors) ? data.errors.join(", ") : null) ||
                    "Token refresh failed",
            );
        }

        saveAuthSession(data);
        window.dispatchEvent(
            new CustomEvent("klwave:auth-refreshed", { detail: data.user }),
        );

        return data.accessToken;
    })();

    try {
        return await refreshInFlight;
    } finally {
        refreshInFlight = null;
    }
}

function clearSessionOnExpiry() {
    clearAuthSession();
    window.dispatchEvent(new CustomEvent("klwave:auth-expired"));
}

function shouldRetryWithRefresh(path, status) {
    if (status !== 401) {
        return false;
    }

    if (!getRefreshToken()) {
        return false;
    }

    return (
        !path.startsWith("/api/auth/login") &&
        !path.startsWith("/api/auth/register") &&
        !path.startsWith(AUTH_REFRESH_PATH)
    );
}

/**
 * Выполняет HTTP-запрос к backend с JSON и Bearer-токеном.
 * При 401 автоматически обновляет access token и повторяет запрос.
 *
 * @param {string} path — путь вида `/api/profile`.
 * @param {RequestInit} [options]
 * @param {boolean} [allowRefresh]
 * @returns {Promise<Response>}
 */
export async function apiFetch(path, options = {}, allowRefresh = true) {
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    };

    const token = getAccessToken();
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers,
    });

    if (!allowRefresh || !shouldRetryWithRefresh(path, response.status)) {
        return response;
    }

    try {
        await refreshAccessToken();
    } catch {
        clearSessionOnExpiry();
        return response;
    }

    return apiFetch(path, options, false);
}

/**
 * @param {Response} response
 * @returns {Promise<unknown>}
 */
async function parseJsonResponse(response) {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const message =
            data.message ||
            (Array.isArray(data.errors) ? data.errors.join(", ") : null) ||
            `HTTP ${response.status}`;
        throw new Error(message);
    }

    return data;
}

/**
 * GET /api/calculatedCost?costJson=…
 *
 * @param {object} costPayload — `{ taskIndex, selectedOptions, quantity }`.
 * @returns {Promise<number>}
 */
export async function fetchCalculatedCost(costPayload) {
    const url = `${API_BASE}/api/calculatedCost?costJson=${encodeURIComponent(JSON.stringify(costPayload))}`;
    const response = await fetch(url);
    const data = await parseJsonResponse(response);

    if (typeof data.calculatedCost !== "number") {
        throw new Error("Некорректный ответ расчёта стоимости");
    }

    return data.calculatedCost;
}

/**
 * POST /api/auth/register
 */
export async function registerUser(body) {
    const response = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(body),
    });
    const data = await parseJsonResponse(response);
    saveAuthSession(data);
    return data;
}

/**
 * POST /api/auth/login
 */
export async function loginUser(body) {
    const response = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(body),
    });
    const data = await parseJsonResponse(response);
    saveAuthSession(data);
    return data;
}

/** POST /api/auth/logout */
export async function logoutUser() {
    const refreshToken = getRefreshToken();

    if (refreshToken) {
        await apiFetch("/api/auth/logout", {
            method: "POST",
            body: JSON.stringify({ refreshToken }),
        }).catch(() => {});
    }

    clearAuthSession();
}

/** GET /api/profile */
export async function fetchProfile() {
    const response = await apiFetch("/api/profile");
    return parseJsonResponse(response);
}

/** PATCH /api/profile */
export async function patchProfile(body) {
    const response = await apiFetch("/api/profile", {
        method: "PATCH",
        body: JSON.stringify(body),
    });
    const data = await parseJsonResponse(response);
    saveStoredUser(data.user);
    return data;
}

/** GET /api/applications */
export async function fetchApplications(params = {}) {
    const query = new URLSearchParams();

    if (params.limit) query.set("limit", String(params.limit));
    if (params.offset) query.set("offset", String(params.offset));

    const suffix = query.toString() ? `?${query}` : "";
    const response = await apiFetch(`/api/applications${suffix}`);
    return parseJsonResponse(response);
}

/**
 * POST /api/feedback — публичная заявка (калькулятор / форма).
 */
export async function submitFeedback(body) {
    const response = await apiFetch("/api/feedback", {
        method: "POST",
        body: JSON.stringify(body),
    });
    return parseJsonResponse(response);
}

/**
 * POST /api/applications — заявка авторизованного пользователя.
 */
export async function createApplication(body) {
    const response = await apiFetch("/api/applications", {
        method: "POST",
        body: JSON.stringify(body),
    });
    return parseJsonResponse(response);
}

export { getStoredUser, getAccessToken };
