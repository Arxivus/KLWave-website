import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
    getAccessToken,
    getStoredUser,
    loginUser,
    logoutUser,
    registerUser,
} from "@utils/api";
import { saveStoredUser } from "@utils/authStorage";

const AuthContext = createContext(null);

/**
 * Провайдер авторизации: хранит пользователя и методы login/register/logout.
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => getStoredUser());
    const isAuthenticated = Boolean(getAccessToken() && user);

    const login = useCallback(async (email, password) => {
        const data = await loginUser({ email, password });
        setUser(data.user);
        return data;
    }, []);

    const register = useCallback(async (payload) => {
        const data = await registerUser(payload);
        setUser(data.user);
        return data;
    }, []);

    const logout = useCallback(async () => {
        await logoutUser();
        setUser(null);
    }, []);

    const updateUser = useCallback((nextUser) => {
        saveStoredUser(nextUser);
        setUser(nextUser);
    }, []);

    useEffect(() => {
        const onRefreshed = (event) => {
            setUser(event.detail ?? getStoredUser());
        };

        const onExpired = () => {
            setUser(null);
        };

        window.addEventListener("klwave:auth-refreshed", onRefreshed);
        window.addEventListener("klwave:auth-expired", onExpired);

        return () => {
            window.removeEventListener("klwave:auth-refreshed", onRefreshed);
            window.removeEventListener("klwave:auth-expired", onExpired);
        };
    }, []);

    const value = useMemo(
        () => ({
            user,
            isAuthenticated,
            login,
            register,
            logout,
            updateUser,
        }),
        [user, isAuthenticated, login, register, logout, updateUser],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** @returns {ReturnType<typeof AuthProvider extends (...args: any) => infer R ? R : never>} */
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return ctx;
}
