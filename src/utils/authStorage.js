const ACCESS_TOKEN_KEY = "klwave_access_token";
const REFRESH_TOKEN_KEY = "klwave_refresh_token";
const USER_KEY = "klwave_user";

/**
 * Сохраняет токены и профиль после login/register.
 *
 * @param {{ accessToken: string, refreshToken: string, user: object }} data
 */
export function saveAuthSession(data) {
    localStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
}

/**
 * @returns {string | null} access JWT.
 */
export function getAccessToken() {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
}

/**
 * @returns {string | null} refresh token.
 */
export function getRefreshToken() {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
}

/**
 * @returns {object | null} сохранённый пользователь.
 */
export function getStoredUser() {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;

    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

/** Очищает сессию (logout). */
export function clearAuthSession() {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
}

/**
 * @param {object | null} user
 */
export function saveStoredUser(user) {
    if (user) {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
}

export { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY, USER_KEY };
