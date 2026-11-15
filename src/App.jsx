
import React, { useState } from "react";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LearningProvider } from "./context/LearningContext";
import { NotificationProvider, useNotification } from "./context/NotificationContext";

// Layout components
import { Sidebar } from "./components/layout/Sidebar";
import { Topbar } from "./components/layout/Topbar";
import { NotificationDrawer } from "./components/layout/NotificationDrawer";

// Pages
import { LandingPage } from "./pages/LandingPage/LandingPage";
import { Dashboard } from "./pages/Dashboard/Dashboard";
import { AITutor } from "./pages/AITutor/AITutor";
import { KnowledgeMasteryMap } from "./pages/KnowledgeMasteryMap/KnowledgeMasteryMap";
import { PastPapers } from "./pages/PastPapers/PastPapers";
import { ExamSimulator } from "./pages/ExamSimulator/ExamSimulator";
import { Courses } from "./pages/Courses/Courses";
import { RevisionPlanner } from "./pages/RevisionPlanner/RevisionPlanner";
import { Analytics } from "./pages/Analytics/Analytics";
import { Settings } from "./pages/Settings/Settings";
import { AuthModal } from "./pages/Auth/AuthModal";

import { CheckCircle2, AlertCircle } from "lucide-react";
import "./styles.css";

function MainAppShell() {
  const [currentPage, setCurrentPage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toast } = useNotification();
  const { isAuthenticated } = useAuth();

  // If user chooses Landing page, show public homepage
  if (currentPage === "Landing") {
    return (
      <>
        <LandingPage onEnterApp={() => setCurrentPage("Dashboard")} />
        <AuthModal />
        {toast && (
          <div className="toast">
            {toast.type === "warning" ? <AlertCircle size={17} /> : <CheckCircle2 size={17} />}
            <span>{toast.message}</span>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="app-shell">
      {/* Sidebar Navigation */}
      <Sidebar
        currentPage={currentPage}
        setPage={setCurrentPage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Learning Space Area */}
      <main className="main-area">
        <Topbar
          currentPage={currentPage}
          setPage={setCurrentPage}
          setMobileOpen={setMobileOpen}
        />

        <div className="page-content animate-fade-in">
          {currentPage === "Dashboard" && <Dashboard setPage={setCurrentPage} />}
          {currentPage === "AI Tutor" && <AITutor />}
          {currentPage === "Knowledge Map" && <KnowledgeMasteryMap setPage={setCurrentPage} />}
          {currentPage === "Past Papers" && <PastPapers />}
          {currentPage === "Exam Simulator" && <ExamSimulator setPage={setCurrentPage} />}
          {currentPage === "Courses" && <Courses setPage={setCurrentPage} />}
          {currentPage === "Revision Planner" && <RevisionPlanner setPage={setCurrentPage} />}
          {currentPage === "Analytics" && <Analytics setPage={setCurrentPage} />}
          {currentPage === "Settings" && <Settings />}
        </div>
      </main>

      {/* Slide-over Notifications Centre */}
      <NotificationDrawer />

      {/* Authentication Dialog (Login / Register / Verify) */}
      <AuthModal />

      {/* Global Interactive Toast Alert */}
      {toast && (
        <div className="toast">
          {toast.type === "warning" ? (
            <AlertCircle size={17} style={{ color: "#f59e0b" }} />
          ) : (
            <CheckCircle2 size={17} style={{ color: "#10b981" }} />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <LearningProvider>
          <NotificationProvider>
            <MainAppShell />
          </NotificationProvider>
        </LearningProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
