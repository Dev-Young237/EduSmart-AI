import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { LearningProvider } from "./context/LearningContext";
import { NotificationProvider } from "./context/NotificationContext";
import { ProtectedRoute } from "./components/router/ProtectedRoute";
import { ErrorBoundary } from "./components/common/ErrorBoundary";

// ── Student shell & pages ──────────────────────────────────────
import { Sidebar } from "./components/layout/Sidebar";
import { Topbar } from "./components/layout/Topbar";
import { NotificationDrawer } from "./components/layout/NotificationDrawer";
import { AuthModal } from "./pages/Auth/AuthModal";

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

// ── Admin dashboards ───────────────────────────────────────────
import { SuperAdminDashboard } from "./pages/SuperAdmin/SuperAdminDashboard";
import { AcademicAdminDashboard } from "./pages/AcademicAdmin/AcademicAdminDashboard";

import { CheckCircle2, AlertCircle } from "lucide-react";
import { useNotification } from "./context/NotificationContext";
import "./styles.css";

// ─────────────────────────────────────────────────────────────────
// Student shell — sidebar + topbar + page content.
// Navigation is URL-driven via react-router-dom (useNavigate/useLocation).
// Sidebar and Topbar self-manage their active state from the URL.
// ─────────────────────────────────────────────────────────────────
function StudentShell({ children }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="app-shell">
      <Sidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <main className="main-area">
        <Topbar
          setMobileOpen={setMobileOpen}
        />
        <div className="page-content animate-fade-in">
          {children}
        </div>
      </main>
      <NotificationDrawer />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// Loading spinner for Suspense boundaries
// ─────────────────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="page-loader">
      <div className="page-loader__spinner" />
      <p>Loading…</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// LandingWrapper — gives LandingPage access to useNavigate
// (must be inside BrowserRouter, so we cannot use navigate in AppRouter directly)
// ─────────────────────────────────────────────────────────────────
function LandingWrapper({ initialModalView }) {
  const navigate = useNavigate();
  const { isAuthenticated, user, openAuthModal } = useAuth();

  React.useEffect(() => {
    if (!isAuthenticated && initialModalView) {
      openAuthModal(initialModalView);
    }
  }, [isAuthenticated, initialModalView]);

  const handleEnterApp = (targetPath) => {
    const destination = typeof targetPath === "string" ? targetPath : "/dashboard";
    if (!isAuthenticated) {
      sessionStorage.setItem("edusmart_intended_path", destination);
      openAuthModal("login");
      return;
    }
    if (user?.role === "super_admin")    return navigate("/admin");
    if (user?.role === "academic_admin") return navigate("/academic");
    navigate(destination);
  };

  return <LandingPage onEnterApp={handleEnterApp} />;
}

// ─────────────────────────────────────────────────────────────────
// Router — decides which dashboard based on role
// ─────────────────────────────────────────────────────────────────
function AppRouter() {
  const { isAuthenticated, user } = useAuth();
  const { toast } = useNotification();

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public */}
          <Route path="/"         element={<LandingWrapper />} />
          <Route path="/login"    element={<LandingWrapper initialModalView="login" />} />
          <Route path="/register" element={<LandingWrapper initialModalView="register" />} />

          {/* Super Admin */}
          <Route path="/admin/*" element={
            <ProtectedRoute role="super_admin">
              <ErrorBoundary>
                <SuperAdminDashboard />
              </ErrorBoundary>
            </ProtectedRoute>
          } />

          {/* Academic Admin */}
          <Route path="/academic/*" element={
            <ProtectedRoute role="academic_admin">
              <ErrorBoundary>
                <AcademicAdminDashboard />
              </ErrorBoundary>
            </ProtectedRoute>
          } />

          {/* Student routes — all wrapped in StudentShell */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <ErrorBoundary>
                <StudentShell>
                  <Dashboard />
                </StudentShell>
              </ErrorBoundary>
            </ProtectedRoute>
          } />
          <Route path="/ai-tutor" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><AITutor /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/knowledge-map" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><KnowledgeMasteryMap /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/past-papers" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><PastPapers /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/exam-simulator" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><ExamSimulator /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/courses" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><Courses /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/revision-planner" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><RevisionPlanner /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><Analytics /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><Settings /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />

          {/* Smart default redirect based on role */}
          <Route path="*" element={
            isAuthenticated
              ? user?.role === "super_admin"    ? <Navigate to="/admin"     replace />
              : user?.role === "academic_admin" ? <Navigate to="/academic"  replace />
              : <Navigate to="/dashboard" replace />
              : <Navigate to="/" replace />
          } />
        </Routes>
      </Suspense>
      <AuthModal />
      {toast && (
        <div className="toast">
          {toast.type === "warning"
            ? <AlertCircle size={17} style={{ color: "#f59e0b" }} />
            : <CheckCircle2 size={17} style={{ color: "#10b981" }} />}
          <span>{toast.message}</span>
        </div>
      )}
    </BrowserRouter>
  );
}

// ─────────────────────────────────────────────────────────────────
// Root — context providers wrap everything
// ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <LearningProvider>
          <NotificationProvider>
            <AppRouter />
          </NotificationProvider>
        </LearningProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
