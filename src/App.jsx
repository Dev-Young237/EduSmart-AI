import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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
// Student shell wraps the full layout (sidebar + topbar + content)
// ─────────────────────────────────────────────────────────────────
function StudentShell({ children }) {
  const [currentPage, setCurrentPage] = React.useState("Dashboard");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { toast } = useNotification();

  // Map URL-based page prop to sidebar state when child passes it
  return (
    <div className="app-shell">
      <Sidebar
        currentPage={currentPage}
        setPage={setCurrentPage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <main className="main-area">
        <Topbar
          currentPage={currentPage}
          setPage={setCurrentPage}
          setMobileOpen={setMobileOpen}
        />
        <div className="page-content animate-fade-in">
          {children}
        </div>
      </main>
      <NotificationDrawer />
      <AuthModal />
      {toast && (
        <div className="toast">
          {toast.type === "warning"
            ? <AlertCircle size={17} style={{ color: "#f59e0b" }} />
            : <CheckCircle2 size={17} style={{ color: "#10b981" }} />}
          <span>{toast.message}</span>
        </div>
      )}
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
// Router — decides which dashboard based on role
// ─────────────────────────────────────────────────────────────────
function AppRouter() {
  const { isAuthenticated, user } = useAuth();

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage onEnterApp={() => {}} />} />
          <Route path="/login"    element={<LandingPage onEnterApp={() => {}} />} />
          <Route path="/register" element={<LandingPage onEnterApp={() => {}} />} />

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
                  <Dashboard setPage={() => {}} />
                </StudentShell>
              </ErrorBoundary>
            </ProtectedRoute>
          } />
          <Route path="/ai-tutor" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><AITutor /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/knowledge-map" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><KnowledgeMasteryMap setPage={() => {}} /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/past-papers" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><PastPapers /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/exam-simulator" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><ExamSimulator setPage={() => {}} /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/courses" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><Courses setPage={() => {}} /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/revision-planner" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><RevisionPlanner setPage={() => {}} /></StudentShell></ErrorBoundary></ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute><ErrorBoundary><StudentShell><Analytics setPage={() => {}} /></StudentShell></ErrorBoundary></ProtectedRoute>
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
