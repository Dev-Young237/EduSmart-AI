import React from "react";
import {
  Menu,
  ChevronRight,
  Languages,
  Bell,
  Globe,
  LogOut
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../context/NotificationContext";

// Map URL pathname → human-readable page title shown in the breadcrumb
const PATH_LABELS = {
  "/dashboard":        "Dashboard",
  "/ai-tutor":         "AI Tutor",
  "/knowledge-map":    "Knowledge Mastery Map",
  "/past-papers":      "Past Papers",
  "/exam-simulator":   "Exam Simulator",
  "/courses":          "Courses",
  "/revision-planner": "Revision Planner",
  "/analytics":        "Analytics",
  "/settings":         "Settings"
};

export function Topbar({ setMobileOpen }) {
  const { language, setLanguage, t } = useLanguage();
  const { user, switchRole, logout } = useAuth();
  const { unreadCount, setIsDrawerOpen } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const pageLabel = PATH_LABELS[location.pathname] || "Dashboard";

  return (
    <header className="topbar">
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          className="menu-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <div className="crumb">
          <span
            onClick={() => navigate("/dashboard")}
            style={{ cursor: "pointer", color: "#64748b" }}
          >
            EduSmart AI
          </span>
          <ChevronRight size={14} />
          <b>{pageLabel}</b>
        </div>
      </div>

      <div className="top-actions">
        {/* Quick link to Landing Page */}
        <button
          onClick={() => navigate("/")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "11px",
            fontWeight: 700,
            color: "#3478f6",
            background: "#edf3ff",
            padding: "6px 11px",
            borderRadius: "8px",
            border: "1px solid #dce8ff"
          }}
          title="View Public Landing Page"
        >
          <Globe size={14} />
          <span>{t("nav.home")}</span>
        </button>

        {/* Dashboard Switcher */}
        <select
          value={user?.role || "student"}
          onChange={async (e) => {
            const newRole = e.target.value;
            await switchRole(newRole);
            if (newRole === "super_admin") navigate("/admin");
            else if (newRole === "academic_admin") navigate("/academic");
            else navigate("/dashboard");
          }}
          style={{
            padding: "6px 10px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            fontSize: "11px",
            fontWeight: 700,
            background: "#f8fafc",
            color: "#1e293b",
            cursor: "pointer"
          }}
          title="Switch Dashboard"
        >
          <option value="student">🎓 Student Dashboard</option>
          <option value="academic_admin">🏛️ Academic Admin</option>
          <option value="super_admin">🛡️ Super Admin</option>
        </select>

        {/* Bilingual Language Selector */}
        <div className="language-select">
          <Languages size={15} style={{ color: "#3478f6" }} />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select Language"
            style={{ fontWeight: 600 }}
          >
            <option value="en">English (GCE)</option>
            <option value="fr">Français (BEPC/Bacc)</option>
          </select>
        </div>

        {/* Notification Bell */}
        <button
          className="icon-btn"
          onClick={() => setIsDrawerOpen(prev => !prev)}
          aria-label="Notifications"
          style={{ position: "relative" }}
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-4px",
                right: "-5px",
                backgroundColor: "#ef4444",
                color: "#ffffff",
                fontSize: "9px",
                fontWeight: 800,
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                border: "2px solid #ffffff"
              }}
            >
              {unreadCount}
            </span>
          )}
        </button>

        {/* Top User Profile */}
        <div
          className="top-user"
          onClick={() => navigate("/settings")}
          style={{ cursor: "pointer" }}
        >
          <div
            className="avatar"
            style={{ background: user?.avatarBg, color: user?.avatarColor }}
          >
            {user?.initials || "SP"}
          </div>
          <div>
            <b>{user?.name ? user.name.split(" ")[0] : "Samuel"}</b>
            <small>{user?.level || "Student"}</small>
          </div>
        </div>

        {/* Sign Out Button */}
        <button
          onClick={async () => {
            await logout();
            navigate("/");
          }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "11px",
            fontWeight: 700,
            color: "#dc2626",
            background: "#fef2f2",
            padding: "6px 11px",
            borderRadius: "8px",
            border: "1px solid #fecaca",
            cursor: "pointer"
          }}
          title={t("nav.logout")}
        >
          <LogOut size={14} />
          <span>{t("nav.logout")}</span>
        </button>
      </div>
    </header>
  );
}
