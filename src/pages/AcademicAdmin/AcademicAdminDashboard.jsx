import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen, FileText, HelpCircle, GraduationCap,
  Layers, CheckSquare, ChevronRight, Menu, X,
  LogOut, Bell, Upload, List, PlusCircle, Eye
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { AcademicOverview } from "./AcademicOverview";
import { AcademicSubjects } from "./AcademicSubjects";
import { AcademicPapers } from "./AcademicPapers";
import { AcademicQuestions } from "./AcademicQuestions";
import { AcademicCourses } from "./AcademicCourses";

const NAV_ITEMS = [
  { id: "overview",   label: "Overview",          icon: GraduationCap },
  { id: "subjects",   label: "Subjects & Topics",  icon: Layers        },
  { id: "papers",     label: "Past Papers",         icon: FileText      },
  { id: "questions",  label: "Questions",           icon: HelpCircle    },
  { id: "courses",    label: "Courses & Lessons",   icon: BookOpen      },
];

export function AcademicAdminDashboard() {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const [page, setPage] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "overview":  return <AcademicOverview />;
      case "subjects":  return <AcademicSubjects />;
      case "papers":    return <AcademicPapers />;
      case "questions": return <AcademicQuestions />;
      case "courses":   return <AcademicCourses />;
      default:          return <AcademicOverview />;
    }
  };

  const currentNav = NAV_ITEMS.find(n => n.id === page);

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar admin-sidebar--teal ${mobileOpen ? "admin-sidebar--open" : ""}`}>
        <div className="admin-sidebar__logo">
          <div className="admin-sidebar__logo-mark admin-sidebar__logo-mark--teal">ES</div>
          <div>
            <div className="admin-sidebar__logo-name">EduSmart AI</div>
            <div className="admin-sidebar__logo-role">Academic Admin</div>
          </div>
          <button className="admin-sidebar__close" onClick={() => setMobileOpen(false)}>
            <X size={18}/>
          </button>
        </div>

        <nav className="admin-nav">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button key={id}
              className={`admin-nav__item ${page === id ? "admin-nav__item--active admin-nav__item--teal" : ""}`}
              onClick={() => { setPage(id); setMobileOpen(false); }}>
              <Icon size={18}/><span>{label}</span>
              {page === id && <ChevronRight size={14} className="admin-nav__chevron"/>}
            </button>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <div className="admin-sidebar__user">
            <div className="admin-avatar admin-avatar--teal">
              {user?.name?.split(" ").map(n => n[0]).join("").slice(0,2) || "AA"}
            </div>
            <div className="admin-sidebar__user-info">
              <div className="admin-sidebar__user-name">{user?.name || "Academic Admin"}</div>
              <div className="admin-sidebar__user-email">{user?.email || ""}</div>
            </div>
          </div>
          <button className="admin-sidebar__logout" onClick={logout}>
            <LogOut size={16}/><span>Sign out</span>
          </button>
        </div>
      </aside>

      {mobileOpen && <div className="admin-overlay" onClick={() => setMobileOpen(false)}/>}

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button className="admin-topbar__menu" onClick={() => setMobileOpen(true)}>
              <Menu size={20}/>
            </button>
            <div className="admin-topbar__breadcrumb">
              <span className="admin-topbar__section">Academic</span>
              <ChevronRight size={14} className="admin-topbar__sep"/>
              <span className="admin-topbar__page">{currentNav?.label}</span>
            </div>
          </div>
          <div className="admin-topbar__right">
            <select
              value={user?.role || "academic_admin"}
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
            <span className="admin-badge admin-badge--teal">Academic Admin</span>
            <button className="admin-topbar__icon-btn"><Bell size={18}/></button>
            <div className="admin-avatar admin-avatar--teal admin-avatar--sm">
              {user?.name?.split(" ").map(n => n[0]).join("").slice(0,2) || "AA"}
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
        <main className="admin-content">{renderPage()}</main>
      </div>
    </div>
  );
}
