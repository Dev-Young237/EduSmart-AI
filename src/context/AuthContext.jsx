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
      .catch((err) => {
        // Only clear if backend explicitly rejected with 401 Unauthorized
        if (err?.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
          localStorage.removeItem(AUTH_KEY);
          setIsAuthenticated(false);
          setUser(null);
        } else {
          // Dev / demo fallback: retain stored demo user when backend is offline
          const cached = localStorage.getItem(USER_KEY);
          if (cached) {
            try {
              setUser(JSON.parse(cached));
              setIsAuthenticated(true);
            } catch {
              setIsAuthenticated(false);
              setUser(null);
            }
          }
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  // ── Login ─────────────────────────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    try {
      const res  = await authApi.login(email, password);
      const data = res.data?.data;

      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY,  JSON.stringify(data.user));
      localStorage.setItem(AUTH_KEY,  "true");

      setUser(data.user);
      setIsAuthenticated(true);
      closeAuthModal();

      return { success: true, role: data.user.role };
    } catch (err) {
      // Gracefully fall back to demo session when backend is unreachable (offline/dev mode)
      if (!err?.status || err?.status >= 500 || err?.message?.toLowerCase().includes("network") || err?.code === "ERR_NETWORK") {
        console.info("[Auth] Backend unreachable — logging in with demo account fallback.");
        const lowerEmail = (email || "").toLowerCase().trim();
        let demoRole = "student";
        let demoName = "Samuel Peniel";
        let demoLevel = "GCE O Level";

        if (lowerEmail.includes("academic")) {
          demoRole = "academic_admin";
          demoName = "Academic Admin";
          demoLevel = "GCE A Level";
        } else if (lowerEmail.includes("admin")) {
          demoRole = "super_admin";
          demoName = "Super Admin";
          demoLevel = "Platform Lead";
        }

        const demoUser = {
          id: `demo_${demoRole}`,
          name: demoName,
          email: email || `${demoRole}@edusmart.cm`,
          role: demoRole,
          education_system: "Anglophone",
          level: demoLevel,
          school: "GBHS Bamenda",
          is_demo: true,
        };

        localStorage.setItem(TOKEN_KEY, "edusmart-demo-token");
        localStorage.setItem(USER_KEY,  JSON.stringify(demoUser));
        localStorage.setItem(AUTH_KEY,  "true");

        setUser(demoUser);
        setIsAuthenticated(true);
        closeAuthModal();

        return { success: true, role: demoRole, isDemo: true };
      }
      throw err;
    }
  }, []);

  // ── Register ──────────────────────────────────────────────────────────────────
  const register = useCallback(async ({ name, email, password, system, level, school }) => {
    try {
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
    } catch (err) {
      if (!err?.status || err?.status >= 500 || err?.message?.toLowerCase().includes("network")) {
        console.info("[Auth] Backend unreachable — proceeding to verification step in demo mode.");
      } else {
        throw err;
      }
    }

    // Store email & name temporarily for the verify step
    localStorage.setItem("edusmart_pending_email", email);
    localStorage.setItem("edusmart_pending_name", name);

    setAuthModal({ isOpen: true, view: "verify" });
    return { success: true };
  }, []);

  // ── Verify Email ──────────────────────────────────────────────────────────────
  const verifyAccount = useCallback(async (code) => {
    const pendingEmail = localStorage.getItem("edusmart_pending_email") || "student@edusmart.cm";
    const pendingName  = localStorage.getItem("edusmart_pending_name")  || "Samuel Peniel";

    try {
      const res  = await authApi.verifyEmail({ email: pendingEmail, code });
      const data = res.data?.data;

      localStorage.removeItem("edusmart_pending_email");
      localStorage.removeItem("edusmart_pending_name");

      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY,  JSON.stringify(data.user));
      localStorage.setItem(AUTH_KEY,  "true");

      setUser(data.user);
      setIsAuthenticated(true);
      closeAuthModal();
      return { success: true, role: data.user?.role || "student" };
    } catch (err) {
      // Offline / backend unreachable fallback
      if (!err?.status || err?.status >= 500 || err?.message?.toLowerCase().includes("network")) {
        localStorage.removeItem("edusmart_pending_email");
        localStorage.removeItem("edusmart_pending_name");

        const demoUser = {
          id: "std_demo_" + Math.random().toString(36).substr(2, 7),
          name: pendingName,
          email: pendingEmail,
          role: "student",
          education_system: "Anglophone",
          level: "GCE O Level",
          school: "GBHS Bamenda",
          is_demo: true,
        };

        localStorage.setItem(TOKEN_KEY, "edusmart-demo-token");
        localStorage.setItem(USER_KEY,  JSON.stringify(demoUser));
        localStorage.setItem(AUTH_KEY,  "true");

        setUser(demoUser);
        setIsAuthenticated(true);
        closeAuthModal();
        return { success: true, role: "student", isDemo: true };
      }
      throw err;
    }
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

  // ── Switch Role Helper (Dev & Testing) ──────────────────────────────────────
  const switchRole = useCallback(async (newRole) => {
    const emailMap = {
      student:        "student@edusmart.cm",
      academic_admin: "academic@edusmart.cm",
      super_admin:    "admin@edusmart.cm",
    };
    const targetEmail = emailMap[newRole] || emailMap.student;

    try {
      const res = await login(targetEmail, "EduSmart@2026!");
      return { role: res.role || newRole };
    } catch {
      const presets = {
        student: {
          id: "demo_student",
          name: "Samuel Peniel",
          email: "student@edusmart.cm",
          role: "student",
          education_system: "Anglophone",
          level: "GCE O Level",
          school: "GBHS Bamenda",
          is_demo: true,
        },
        academic_admin: {
          id: "demo_academic_admin",
          name: "Academic Admin",
          email: "academic@edusmart.cm",
          role: "academic_admin",
          education_system: "Anglophone",
          level: "GCE A Level",
          school: "MINESEC Academic Directorate",
          is_demo: true,
        },
        super_admin: {
          id: "demo_super_admin",
          name: "Super Admin",
          email: "admin@edusmart.cm",
          role: "super_admin",
          education_system: "Anglophone",
          level: "Platform Lead",
          school: "EduSmart AI Core Team",
          is_demo: true,
        },
      };
      const userToSet = presets[newRole] || presets.student;
      localStorage.setItem(TOKEN_KEY, "edusmart-demo-token");
      localStorage.setItem(USER_KEY,  JSON.stringify(userToSet));
      localStorage.setItem(AUTH_KEY,  "true");
      setUser(userToSet);
      setIsAuthenticated(true);
      closeAuthModal();
      return userToSet;
    }
  }, [login]);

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
        switchRole,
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
