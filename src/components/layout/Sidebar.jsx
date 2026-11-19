import React from "react";
import {
  LayoutDashboard,
  Bot,
  FileText,
  Timer,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  Network,
  Settings,
  CircleHelp,
  ArrowUpRight,
  LogOut,
  X
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useNotification } from "../../context/NotificationContext";

// Map route path → nav item id
const PATH_TO_ID = {
  "/dashboard":       "Dashboard",
  "/ai-tutor":        "AI Tutor",
  "/knowledge-map":   "Knowledge Map",
  "/past-papers":     "Past Papers",
  "/exam-simulator":  "Exam Simulator",
  "/courses":         "Courses",
  "/revision-planner":"Revision Planner",
  "/analytics":       "Analytics",
  "/settings":        "Settings"
};

// Map nav item id → route path
const ID_TO_PATH = {
  "Dashboard":        "/dashboard",
  "AI Tutor":         "/ai-tutor",
  "Knowledge Map":    "/knowledge-map",
  "Past Papers":      "/past-papers",
  "Exam Simulator":   "/exam-simulator",
  "Courses":          "/courses",
  "Revision Planner": "/revision-planner",
  "Analytics":        "/analytics",
  "Settings":         "/settings"
};

export function Sidebar({ mobileOpen, setMobileOpen }) {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const currentId = PATH_TO_ID[location.pathname] || "Dashboard";

  const navItems = [
    { id: "Dashboard",        label: t("nav.dashboard"),       icon: LayoutDashboard },
    { id: "AI Tutor",         label: t("nav.aiTutor"),         icon: Bot,              isNew: true },
    { id: "Knowledge Map",    label: t("nav.masteryMap"),      icon: Network,          isHot: true },
    { id: "Past Papers",      label: t("nav.pastPapers"),      icon: FileText },
    { id: "Exam Simulator",   label: t("nav.examSimulator"),   icon: Timer },
    { id: "Courses",          label: t("nav.courses"),         icon: BookOpen },
    { id: "Revision Planner", label: t("nav.revisionPlanner"), icon: CalendarDays },
    { id: "Analytics",        label: t("nav.analytics"),       icon: ChartNoAxesCombined }
  ];

  const handleNavClick = (id) => {
    const path = ID_TO_PATH[id];
    if (path) navigate(path);
    if (setMobileOpen) setMobileOpen(false);
  };

  return (
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`} aria-label="Main Navigation">
      <div className="brand">
        <div className="brand-mark" onClick={() => handleNavClick("Dashboard")}>
          <BookOpen size={21} />
          <span>✦</span>
        </div>
        <span onClick={() => handleNavClick("Dashboard")}>
          EduSmart <b>AI</b>
        </span>
        <button
          className="mobile-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X size={19} />
        </button>
      </div>

      <div className="side-label">{t("nav.learningSpace")}</div>

      <nav>
        {navItems.map(({ id, label, icon: Icon, isNew, isHot }) => {
          const isActive = currentId === id;
          return (
            <button
              key={id}
              className={`nav-item ${isActive ? "active" : ""}`}
              onClick={() => handleNavClick(id)}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={18} />
              <span>{label}</span>
              {isNew && <span className="new-dot" title="AI feature" />}
              {isHot && (
                <span
                  style={{
                    marginLeft: "auto",
                    background: "#edf3ff",
                    color: "#2563eb",
                    fontSize: "9px",
                    fontWeight: 800,
                    padding: "2px 6px",
                    borderRadius: "6px"
                  }}
                >
                  NEW
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon">
            <CircleHelp size={17} />
          </div>
          <b>{t("nav.needHand")}</b>
          <p>{t("nav.helpCenterDesc")}</p>
          <button
            onClick={() =>
              showToast("EduSmart Help Centre: 24/7 WhatsApp & Email support active.")
            }
          >
            {t("nav.visitHelp")} <ArrowUpRight size={13} />
          </button>
        </div>

        <button
          className={`nav-item ${currentId === "Settings" ? "active" : ""}`}
          onClick={() => handleNavClick("Settings")}
        >
          <Settings size={18} />
          <span>{t("nav.settings")}</span>
        </button>

        <button
          className="nav-item"
          onClick={() => {
            logout();
            navigate("/");
          }}
          style={{ color: "#ef4444" }}
        >
          <LogOut size={18} />
          <span>{t("nav.logout")}</span>
        </button>

        <div
          className="side-profile"
          onClick={() => handleNavClick("Settings")}
          style={{ cursor: "pointer" }}
        >
          <div className="avatar" style={{ background: user?.avatarBg, color: user?.avatarColor }}>
            {user?.initials || "SP"}
          </div>
          <div>
            <b>{user?.name || "Samuel Peniel"}</b>
            <small>{user?.level || "GCE O Level"} · {user?.system || "Anglophone"}</small>
          </div>
        </div>
      </div>
    </aside>
  );
}
