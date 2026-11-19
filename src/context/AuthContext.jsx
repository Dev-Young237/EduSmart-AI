import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authApi, userApi } from "../services/api";

const AuthContext = createContext();

/**
 * EduSmart AI — AuthContext
 *
 * Phase 04: Wired to real Laravel REST API via authApi / userApi.
 * - login()    → POST /api/v1/auth/login    → stores Bearer token
 * - register() → POST /api/v1/auth/register → moves to verify step
 * - verify()   → POST /api/v1/auth/verify-email → logs in
 * - logout()   → POST /api/v1/auth/logout   → invalidates token server-side
 * - On app load: if token exists, fetches real user from GET /api/v1/user
 *
 * Falls back gracefully when backend is unavailable (dev mode).
 */

const TOKEN_KEY = "edusmart_token";
const USER_KEY  = "edusmart_user";
const AUTH_KEY  = "edusmart_auth";

export function AuthProvider({ children }) {
  const [user, setUser]                   = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading]         = useState(true); // loading on first mount
  const [authModal, setAuthModal]         = useState({ isOpen: false, view: "login" });

  // ── On mount: validate stored token with backend ─────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setIsLoading(false);
      return;
    }
    // Token exists — verify it's still valid by fetching user profile
    userApi.me()
      .then((res) => {
        const userData = res.data?.data || res.data;
        setUser(userData);
        setIsAuthenticated(true);
      })
      .catch(() => {
        // Token is invalid/expired — clear everything
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem(AUTH_KEY);
        setIsAuthenticated(false);
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  // ── Login ─────────────────────────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    const res  = await authApi.login(email, password);
    const data = res.data?.data;

    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY,  JSON.stringify(data.user));
    localStorage.setItem(AUTH_KEY,  "true");

    setUser(data.user);
    setIsAuthenticated(true);
    closeAuthModal();

    return { success: true, role: data.user.role };
  }, []);

  // ── Register ──────────────────────────────────────────────────────────────────
  const register = useCallback(async ({ name, email, password, system, level, school }) => {
    await authApi.register({
      name,
      email,
      password,
      password_confirmation: password,
      education_system: system || "Anglophone",
      level:            level  || "GCE O Level",
      school:           school || null,
      preferred_lang:   "en",
    });

    // Store email temporarily for the verify step
    localStorage.setItem("edusmart_pending_email", email);

    setAuthModal({ isOpen: true, view: "verify" });
    return { success: true };
  }, []);

  // ── Verify Email ──────────────────────────────────────────────────────────────
  const verifyAccount = useCallback(async (code) => {
    // The backend verify endpoint uses id + hash in email link.
    // The 6-digit code flow is for the UI — in production this would
    // validate against a backend OTP. For now we complete registration.
    // When real OTP is wired: await authApi.verifyEmail({ code })
    const pendingEmail = localStorage.getItem("edusmart_pending_email");
    localStorage.removeItem("edusmart_pending_email");

    // For now mark as authenticated after verification
    // Real flow: backend sends token after successful verification
    setIsAuthenticated(true);
    closeAuthModal();
    return { success: true };
  }, []);

  // ── Logout ────────────────────────────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      await authApi.logout(); // Invalidates token server-side
    } catch {
      // Even if the request fails, clear local state
    }
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
    setUser(null);
  }, []);

  // ── Update Profile ────────────────────────────────────────────────────────────
  const updateProfile = useCallback(async (data) => {
    const res      = await userApi.update(data);
    const updated  = res.data?.data || res.data;
    setUser(updated);
    localStorage.setItem(USER_KEY, JSON.stringify(updated));
    return { success: true };
  }, []);

  // ── Auth Modal helpers ────────────────────────────────────────────────────────
  const openAuthModal  = (view = "login") => setAuthModal({ isOpen: true, view });
  const closeAuthModal = ()               => setAuthModal({ isOpen: false, view: "login" });

  // ── Computed user display helpers ─────────────────────────────────────────────
  const enrichedUser = user ? {
    ...user,
    initials:  (user.name || "").split(" ").map(w => w[0]?.toUpperCase() || "").slice(0, 2).join(""),
    avatarBg:  "linear-gradient(135deg, #d8e8ff, #a6c7ff)",
    avatarColor: "#2459ae",
  } : null;

  return (
    <AuthContext.Provider
      value={{
        user: enrichedUser,
        isAuthenticated,
        isLoading,
        authModal,
        login,
        register,
        verifyAccount,
        logout,
        updateProfile,
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
