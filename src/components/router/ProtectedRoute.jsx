import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/**
 * ProtectedRoute — Guards routes based on authentication and optional role.
 *
 * Usage:
 *   <ProtectedRoute>                     → requires login only
 *   <ProtectedRoute role="super_admin">  → requires login + role
 *   <ProtectedRoute role="academic_admin">
 */
export function ProtectedRoute({ children, role }) {
  const { isAuthenticated, user, isLoading } = useAuth();
  const location = useLocation();

  // Still checking session from localStorage / backend
  if (isLoading) {
    return (
      <div className="page-loader" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
        <div className="page-loader__spinner" />
        <p style={{ marginTop: "12px", color: "#64748b", fontSize: "13px" }}>Loading session…</p>
      </div>
    );
  }

  // Not logged in → redirect to login, preserve intended destination
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role check — if a specific role is required
  if (role && user?.role !== role) {
    // Redirect to their correct dashboard based on actual role
    if (user?.role === "super_admin") return <Navigate to="/admin" replace />;
    if (user?.role === "academic_admin") return <Navigate to="/academic" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
