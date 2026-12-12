import React, { useState, useEffect, useCallback } from "react";
import {
  Search, UserX, UserCheck, Eye, Plus, Mail,
  Loader2, RefreshCw, AlertCircle
} from "lucide-react";
import { adminApi } from "../../services/api";

// ── Demo data fallback ────────────────────────────────────────────────────────
const MOCK_USERS = [
  { id: 1, name: "Amina Fongue",    email: "amina.fongue@gmail.com",      education_system: "Francophone", current_level: "Baccalauréat", status: "active",    created_at: "2026-11-18", exams_taken: 4,  ai_requests: 18 },
  { id: 2, name: "Samuel Peniel",   email: "samuel.peniel@edusmart.cm",   education_system: "Anglophone",  current_level: "GCE O Level",  status: "active",    created_at: "2026-09-01", exams_taken: 6,  ai_requests: 45 },
  { id: 3, name: "Paul Mbarga",     email: "paul.mbarga@gmail.com",       education_system: "Francophone", current_level: "Probatoire",   status: "suspended", created_at: "2026-10-12", exams_taken: 2,  ai_requests: 7  },
  { id: 4, name: "Grace Tanyi",     email: "grace.tanyi@yahoo.com",       education_system: "Anglophone",  current_level: "GCE A Level",  status: "active",    created_at: "2026-10-20", exams_taken: 9,  ai_requests: 62 },
  { id: 5, name: "Ibrahim Oumarou", email: "ibrahim.oumarou@hotmail.com", education_system: "Francophone", current_level: "BEPC",         status: "pending",   created_at: "2026-11-15", exams_taken: 0,  ai_requests: 2  },
  { id: 6, name: "Celine Ngono",    email: "celine.ngono@edusmart.cm",   education_system: "Francophone", current_level: "Baccalauréat", status: "active",    created_at: "2026-09-14", exams_taken: 7,  ai_requests: 38 },
  { id: 7, name: "Fru Gideon",      email: "fru.gideon@gmail.com",        education_system: "Anglophone",  current_level: "GCE O Level",  status: "active",    created_at: "2026-11-01", exams_taken: 3,  ai_requests: 11 },
];

const STATUS_STYLES = {
  active:    { label: "Active",    cls: "sa-badge sa-badge--green" },
  suspended: { label: "Suspended", cls: "sa-badge sa-badge--red"   },
  pending:   { label: "Pending",   cls: "sa-badge sa-badge--amber" },
};

function normalizeUser(u) {
  const computedStatus = u.status
    ? u.status
    : u.is_suspended
    ? "suspended"
    : u.email_verified_at === null
    ? "pending"
    : "active";

  return {
    id:               u.id,
    name:             u.name,
    email:            u.email,
    education_system: u.education_system || u.system || "—",
    current_level:    u.current_level    || u.level  || "—",
    status:           computedStatus,
    created_at:       (u.created_at || u.joined || "").slice(0, 10),
    exams_taken:      u.exams_taken      ?? u.exams   ?? 0,
    ai_requests:      u.ai_requests      ?? u.aiUsage ?? 0,
  };
}

export function SuperAdminUsers() {
  const [search,       setSearch]       = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [users,        setUsers]        = useState([]);
  const [isLoading,    setIsLoading]    = useState(true);
  const [usingDemo,    setUsingDemo]    = useState(false);
  const [actionLoading, setActionLoading] = useState(null); // id of user being actioned

  // ── Fetch users from backend (or fall back to demo) ───────────────────
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await adminApi.users();
      const list = (res.data?.data || res.data || []).map(normalizeUser);
      setUsers(list);
      setUsingDemo(false);
    } catch {
      setUsers(MOCK_USERS.map(normalizeUser));
      setUsingDemo(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  // ── Suspend / Activate ────────────────────────────────────────────────
  const handleToggleSuspend = async (user) => {
    if (usingDemo) {
      // Optimistic UI update in demo mode
      setUsers(prev => prev.map(u =>
        u.id === user.id
          ? { ...u, status: u.status === "suspended" ? "active" : "suspended" }
          : u
      ));
      return;
    }
    setActionLoading(user.id);
    try {
      if (user.status === "suspended") {
        await adminApi.activate(user.id);
      } else {
        await adminApi.suspend(user.id, "Suspended by admin");
      }
      await fetchUsers(); // refresh list from server
    } catch (err) {
      console.error("Toggle suspend failed:", err?.message);
    } finally {
      setActionLoading(null);
    }
  };

  // ── Client-side filter ────────────────────────────────────────────────
  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
                        u.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || u.status === filterStatus;
    return matchSearch && matchStatus;
  });

  // ── Render ────────────────────────────────────────────────────────────
  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">User Management</h1>
          <p className="sa-page-subtitle">View, search, and manage all registered student accounts.</p>
          {usingDemo && (
            <span className="sa-demo-badge">⚠ Demo Data — will sync from backend once deployed</span>
          )}
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            className="sa-btn sa-btn--ghost"
            onClick={fetchUsers}
            disabled={isLoading}
            title="Refresh user list"
          >
            <RefreshCw size={15} style={{ animation: isLoading ? "spin 1s linear infinite" : "none" }} />
          </button>
          <button className="sa-btn sa-btn--primary">
            <Plus size={16} /> Create Account
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="sa-toolbar">
        <div className="sa-search">
          <Search size={16} className="sa-search__icon" />
          <input
            className="sa-search__input"
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="sa-filter-group">
          {["all", "active", "suspended", "pending"].map(s => (
            <button
              key={s}
              className={`sa-filter-btn ${filterStatus === s ? "sa-filter-btn--active" : ""}`}
              onClick={() => setFilterStatus(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="sa-toolbar__count">
          {isLoading ? "Loading…" : `${filtered.length} users`}
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "48px", gap: "12px", color: "#64748b" }}>
          <Loader2 size={22} style={{ animation: "spin 1s linear infinite" }} />
          <span>Loading users…</span>
        </div>
      )}

      {/* Table */}
      {!isLoading && (
        <div className="sa-table-wrap">
          <table className="sa-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>System / Level</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Exams</th>
                <th>AI Requests</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => {
                const st = STATUS_STYLES[u.status] || STATUS_STYLES.pending;
                const isActioning = actionLoading === u.id;
                return (
                  <tr key={u.id} className="sa-table__row">
                    <td>
                      <div className="sa-table__user">
                        <div className="admin-avatar admin-avatar--blue admin-avatar--sm">
                          {u.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="sa-table__name">{u.name}</div>
                          <div className="sa-table__email">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="sa-table__two-line">
                        <span>{u.education_system}</span>
                        <span className="sa-table__sub">{u.current_level}</span>
                      </div>
                    </td>
                    <td><span className={st.cls}>{st.label}</span></td>
                    <td className="sa-table__muted">{u.created_at}</td>
                    <td className="sa-table__center">{u.exams_taken}</td>
                    <td className="sa-table__center">{u.ai_requests}</td>
                    <td>
                      <div className="sa-table__actions">
                        <button className="sa-action-btn sa-action-btn--ghost" title="View profile">
                          <Eye size={15} />
                        </button>
                        <button className="sa-action-btn sa-action-btn--ghost" title="Send email">
                          <Mail size={15} />
                        </button>
                        <button
                          className={`sa-action-btn ${u.status === "suspended" ? "sa-action-btn--green" : "sa-action-btn--red"}`}
                          title={u.status === "suspended" ? "Reactivate account" : "Suspend account"}
                          onClick={() => handleToggleSuspend(u)}
                          disabled={isActioning}
                        >
                          {isActioning
                            ? <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />
                            : u.status === "suspended" ? <UserCheck size={15} /> : <UserX size={15} />
                          }
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="sa-empty">
              <Search size={32} />
              <p>No users match your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
