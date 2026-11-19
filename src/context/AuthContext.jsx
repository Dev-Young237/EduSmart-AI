import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const DEFAULT_USER = {
  id: "std_cm_001",
  name: "Samuel Peniel",
  initials: "SP",
  email: "samuel.peniel@edusmart.cm",
  system: "Anglophone", // or "Francophone"
  level: "GCE O Level", // GCE O Level, GCE A Level, BEPC, Probatoire, Baccalauréat
  school: "GBHS Bamenda",
  city: "Bamenda, North West",
  role: "student",
  avatarBg: "linear-gradient(135deg, #d8e8ff, #a6c7ff)",
  avatarColor: "#2459ae",
  createdAt: "2024-09-01"
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("edusmart_user");
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const savedAuth = localStorage.getItem("edusmart_auth");
    return savedAuth !== null ? JSON.parse(savedAuth) : false;
  });

  const [authModal, setAuthModal] = useState({
    isOpen: false,
    view: "login" // 'login' | 'register' | 'forgot' | 'verify'
  });

  useEffect(() => {
    localStorage.setItem("edusmart_user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("edusmart_auth", JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  const login = (email, password) => {
    // In real version, connects to Laravel REST API /api/v1/auth/login
    const updated = {
      ...user,
      email: email || user.email,
      name: email.split("@")[0].replace(".", " ").replace(/\b\w/g, c => c.toUpperCase()) || user.name
    };
    setUser(updated);
    setIsAuthenticated(true);
    closeAuthModal();
    return { success: true, role: updated.role };
  };

  const register = ({ name, email, system, level, school }) => {
    const initials = name
      .split(" ")
      .map(n => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();

    const newUser = {
      id: "std_" + Math.random().toString(36).substr(2, 9),
      name,
      initials: initials || "ST",
      email,
      system: system || "Anglophone",
      level: level || "GCE O Level",
      school: school || "Lycée Bilingue",
      city: "Cameroon",
      role: "student",
      avatarBg: "linear-gradient(135deg, #e0ecff, #a6c7ff)",
      avatarColor: "#1d4ed8",
      createdAt: new Date().toISOString()
    };

    setUser(newUser);
    // Move to verification step
    setAuthModal({ isOpen: true, view: "verify" });
    return { success: true, user: newUser };
  };

  const verifyAccount = (code) => {
    setIsAuthenticated(true);
    closeAuthModal();
    return { success: true, role: updated.role };
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (data) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  const openAuthModal = (view = "login") => {
    setAuthModal({ isOpen: true, view });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, view: "login" });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        authModal,
        login,
        register,
        verifyAccount,
        logout,
        updateProfile,
        openAuthModal,
        closeAuthModal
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
