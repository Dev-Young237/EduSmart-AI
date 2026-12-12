import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, UserCog, Settings, FileText,
  ShieldCheck, BarChart3, LogOut, Menu, X, Bell,
  TrendingUp, AlertCircle, Activity, Cpu, ChevronRight
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { SuperAdminOverview } from "./SuperAdminOverview";
import { SuperAdminUsers } from "./SuperAdminUsers";
import { SuperAdminAdmins } from "./SuperAdminAdmins";
import { SuperAdminAuditLogs } from "./SuperAdminAuditLogs";
import { SuperAdminPlatformSettings } from "./SuperAdminPlatformSettings";
import { SuperAdminAIMonitor } from "./SuperAdminAIMonitor";

const NAV_ITEMS = [
  { id: "overview",  label: "Overview",           icon: LayoutDashboard },
  { id: "users",     label: "User Management",     icon: Users },
  { id: "admins",    label: "Admin Management",    icon: UserCog },
  { id: "ai",        label: "AI Monitor",          icon: Cpu },
  { id: "audit",     label: "Audit Logs",          icon: ShieldCheck },
  { id: "settings",  label: "Platform Settings",   icon: Settings },
];

export function SuperAdminDashboard() {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const { language, setLanguage } = useLanguage();
  const [page, setPage] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "overview":  return <SuperAdminOverview />;
      case "users":     return <SuperAdminUsers />;
      case "admins":    return <SuperAdminAdmins />;
      case "ai":        return <SuperAdminAIMonitor />;
      case "audit":     return <SuperAdminAuditLogs />;
      case "settings":  return <SuperAdminPlatformSettings />;
      default:          return <SuperAdminOverview />;
    }
  };

  const currentNav = NAV_ITEMS.find(n => n.id === page);

  return (
    <div className="admin-shell">
      {/* ── Sidebar ─────────────────────────────── */}
      <aside className={`admin-sidebar ${mobileOpen ? "admin-sidebar--open" : ""}`}>
        {/* Logo */}
        <div className="admin-sidebar__logo">
          <div className="admin-sidebar__logo-mark">ES</div>
          <div>
            <div className="admin-sidebar__logo-name">EduSmart AI</div>
            <div className="admin-sidebar__logo-role">Super Admin</div>
          </div>
          <button className="admin-sidebar__close" onClick={() => setMobileOpen(false)}>
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="admin-nav">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`admin-nav__item ${page === id ? "admin-nav__item--active" : ""}`}
              onClick={() => { setPage(id); setMobileOpen(false); }}
            >
              <Icon size={18} />
              <span>{label}</span>
              {page === id && <ChevronRight size={14} className="admin-nav__chevron" />}
            </button>
          ))}
        </nav>

        {/* User info + logout */}
        <div className="admin-sidebar__footer">
          <div className="admin-sidebar__user">
            <div className="admin-avatar admin-avatar--red">
              {user?.initials || "SA"}
            </div>
            <div className="admin-sidebar__user-info">
              <div className="admin-sidebar__user-name">{user?.name || "Super Admin"}</div>
              <div className="admin-sidebar__user-email">{user?.email || ""}</div>
            </div>
          </div>
          <button className="admin-sidebar__logout" onClick={logout}>
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="admin-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* ── Main area ───────────────────────────── */}
      <div className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button className="admin-topbar__menu" onClick={() => setMobileOpen(true)}>
              <Menu size={20} />
            </button>
            <div className="admin-topbar__breadcrumb">
              <span className="admin-topbar__section">Administration</span>
              <ChevronRight size={14} className="admin-topbar__sep" />
              <span className="admin-topbar__page">{currentNav?.label}</span>
            </div>
          </div>
          <div className="admin-topbar__right">
            <select
              value={user?.role || "super_admin"}
              onChange={async (e) => {
                const newRole = e.target.value;
                await switchRole(newRole);
                if (newRole === "super_admin") navigate("/admin");
                else if (newRole === "academic_admin") navigate("/academic");
                else navigate("/dashboard");
              }}
              style={{
                padding: "4px 8px",
                borderRadius: "6px",
                border: "1px solid #cbd5e1",
                fontSize: "11px",
                fontWeight: 700,
                background: "#ffffff",
                color: "#1e293b",
                cursor: "pointer",
                marginRight: "6px"
              }}
              title="Switch Dashboard"
            >
              <option value="student">🎓 Student Dashboard</option>
              <option value="academic_admin">🏛️ Academic Admin</option>
              <option value="super_admin">🛡️ Super Admin</option>
            </select>
            <span className="admin-badge admin-badge--red">Super Admin</span>
            <button className="admin-topbar__icon-btn">
              <Bell size={18} />
            </button>
            <div className="admin-avatar admin-avatar--red admin-avatar--sm">
              {user?.initials || "SA"}
            </div>
            <button
              onClick={async () => {
                await logout();
                navigate("/");
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "11px",
                fontWeight: 700,
                color: "#dc2626",
                background: "#fef2f2",
                padding: "6px 10px",
                borderRadius: "7px",
                border: "1px solid #fecaca",
                cursor: "pointer"
              }}
              title="Sign out"
            >
              <LogOut size={14} />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="admin-content">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
