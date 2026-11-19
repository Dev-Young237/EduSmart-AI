import React, { useState } from "react";
import { Search, Filter, UserX, UserCheck, Eye, MoreHorizontal, Plus, Mail } from "lucide-react";

const MOCK_USERS = [
  { id: 1, name: "Amina Fongue",      email: "amina.fongue@gmail.com",      system: "Francophone", level: "Baccalauréat",  status: "active",    joined: "2026-11-18", exams: 4,  aiUsage: 18 },
  { id: 2, name: "Samuel Peniel",     email: "samuel.peniel@edusmart.cm",   system: "Anglophone",  level: "GCE O Level",   status: "active",    joined: "2026-09-01", exams: 6,  aiUsage: 45 },
  { id: 3, name: "Paul Mbarga",       email: "paul.mbarga@gmail.com",       system: "Francophone", level: "Probatoire",    status: "suspended", joined: "2026-10-12", exams: 2,  aiUsage: 7  },
  { id: 4, name: "Grace Tanyi",       email: "grace.tanyi@yahoo.com",       system: "Anglophone",  level: "GCE A Level",   status: "active",    joined: "2026-10-20", exams: 9,  aiUsage: 62 },
  { id: 5, name: "Ibrahim Oumarou",   email: "ibrahim.oumarou@hotmail.com", system: "Francophone", level: "BEPC",          status: "pending",   joined: "2026-11-15", exams: 0,  aiUsage: 2  },
  { id: 6, name: "Celine Ngono",      email: "celine.ngono@edusmart.cm",   system: "Francophone", level: "Baccalauréat",  status: "active",    joined: "2026-09-14", exams: 7,  aiUsage: 38 },
  { id: 7, name: "Fru Gideon",        email: "fru.gideon@gmail.com",        system: "Anglophone",  level: "GCE O Level",   status: "active",    joined: "2026-11-01", exams: 3,  aiUsage: 11 },
];

const STATUS_STYLES = {
  active:    { label: "Active",    cls: "sa-badge sa-badge--green" },
  suspended: { label: "Suspended", cls: "sa-badge sa-badge--red"   },
  pending:   { label: "Pending",   cls: "sa-badge sa-badge--amber" },
};

export function SuperAdminUsers() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [users, setUsers] = useState(MOCK_USERS);

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
                        u.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || u.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const toggleSuspend = (id) => {
    setUsers(prev => prev.map(u =>
      u.id === id
        ? { ...u, status: u.status === "suspended" ? "active" : "suspended" }
        : u
    ));
  };

  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">User Management</h1>
          <p className="sa-page-subtitle">View, search, and manage all registered student accounts.</p>
          <span className="sa-demo-badge">⚠ Demo Data — will sync from backend</span>
        </div>
        <button className="sa-btn sa-btn--primary">
          <Plus size={16} /> Create Account
        </button>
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
        <div className="sa-toolbar__count">{filtered.length} users</div>
      </div>

      {/* Table */}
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
              const st = STATUS_STYLES[u.status];
              return (
                <tr key={u.id} className="sa-table__row">
                  <td>
                    <div className="sa-table__user">
                      <div className="admin-avatar admin-avatar--blue admin-avatar--sm">
                        {u.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <div className="sa-table__name">{u.name}</div>
                        <div className="sa-table__email">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="sa-table__two-line">
                      <span>{u.system}</span>
                      <span className="sa-table__sub">{u.level}</span>
                    </div>
                  </td>
                  <td><span className={st.cls}>{st.label}</span></td>
                  <td className="sa-table__muted">{u.joined}</td>
                  <td className="sa-table__center">{u.exams}</td>
                  <td className="sa-table__center">{u.aiUsage}</td>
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
                        title={u.status === "suspended" ? "Reactivate" : "Suspend"}
                        onClick={() => toggleSuspend(u.id)}
                      >
                        {u.status === "suspended" ? <UserCheck size={15} /> : <UserX size={15} />}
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
    </div>
  );
}
