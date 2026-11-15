import React from "react";
import {
  Menu,
  ChevronRight,
  Languages,
  Bell,
  Globe,
  Sparkles
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../context/NotificationContext";

export function Topbar({ currentPage, setPage, setMobileOpen }) {
  const { language, setLanguage, t } = useLanguage();
  const { user } = useAuth();
  const { unreadCount, setIsDrawerOpen } = useNotification();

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
            onClick={() => setPage("Dashboard")}
            style={{ cursor: "pointer", color: "#64748b" }}
          >
            EduSmart AI
          </span>
          <ChevronRight size={14} />
          <b>{currentPage}</b>
        </div>
      </div>

      <div className="top-actions">
        {/* Quick link to Landing Page */}
        <button
          onClick={() => setPage("Landing")}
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
          onClick={() => setPage("Settings")}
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
      </div>
    </header>
  );
}
