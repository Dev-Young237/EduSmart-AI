import React, { useState } from "react";
import { Plus, Edit3, PowerOff, Power, Shield, Mail, Calendar } from "lucide-react";

const MOCK_ADMINS = [
  { id: 1, name: "Dr. Nkemdirim Chukwu", email: "nkemdirim@edusmart.cm",  status: "active",   created: "2026-09-01", subjects: ["Mathematics", "Physics"],    lastActive: "Today"       },
  { id: 2, name: "Mme Essomba Claire",   email: "essomba@edusmart.cm",    status: "active",   created: "2026-09-15", subjects: ["Biology", "Chemistry"],       lastActive: "Yesterday"   },
  { id: 3, name: "M. Hamidou Bello",     email: "hamidou@edusmart.cm",    status: "inactive", created: "2026-10-01", subjects: ["Literature", "Philosophie"],  lastActive: "3 weeks ago" },
];

export function SuperAdminAdmins() {
  const [admins, setAdmins] = useState(MOCK_ADMINS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });

  const toggleStatus = (id) => {
    setAdmins(prev => prev.map(a =>
      a.id === id ? { ...a, status: a.status === "active" ? "inactive" : "active" } : a
    ));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setAdmins(prev => [...prev, {
      id: Date.now(), name: form.name, email: form.email,
      status: "active", created: new Date().toISOString().split("T")[0],
      subjects: [], lastActive: "Just created"
    }]);
    setForm({ name: "", email: "" });
    setShowForm(false);
  };

  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">Admin Management</h1>
          <p className="sa-page-subtitle">Create and manage Academic Administrator accounts. Only Super Admins can perform this action.</p>
          <span className="sa-demo-badge">⚠ Demo Data — will sync from backend</span>
        </div>
        <button className="sa-btn sa-btn--primary" onClick={() => setShowForm(v => !v)}>
          <Plus size={16} /> Create Academic Admin
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <div className="sa-form-card">
          <h3 className="sa-form-card__title">New Academic Admin Account</h3>
          <form className="sa-form" onSubmit={handleCreate}>
            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Full Name</label>
                <input className="sa-input" placeholder="Dr. First Last" value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="sa-form__group">
                <label>Email Address</label>
                <input className="sa-input" type="email" placeholder="admin@edusmart.cm" value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
            </div>
            <div className="sa-form__notice">
              <Shield size={14} />
              A temporary password will be sent to the email address. The admin must change it on first login.
            </div>
            <div className="sa-form__actions">
              <button type="button" className="sa-btn sa-btn--ghost" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="sa-btn sa-btn--primary">Create Account</button>
            </div>
          </form>
        </div>
      )}

      {/* Admin cards */}
      <div className="sa-admin-grid">
        {admins.map(admin => (
          <div key={admin.id} className="sa-admin-card">
            <div className="sa-admin-card__header">
              <div className="admin-avatar admin-avatar--violet">
                {admin.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div className="sa-admin-card__info">
                <div className="sa-admin-card__name">{admin.name}</div>
                <div className="sa-admin-card__email">{admin.email}</div>
              </div>
              <span className={`sa-badge ${admin.status === "active" ? "sa-badge--green" : "sa-badge--red"}`}>
                {admin.status === "active" ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="sa-admin-card__meta">
              <div className="sa-admin-card__meta-item">
                <Calendar size={13} />
                <span>Created {admin.created}</span>
              </div>
              <div className="sa-admin-card__meta-item">
                <Power size={13} />
                <span>Last active: {admin.lastActive}</span>
              </div>
            </div>

            {admin.subjects.length > 0 && (
              <div className="sa-admin-card__subjects">
                {admin.subjects.map(s => (
                  <span key={s} className="sa-tag">{s}</span>
                ))}
              </div>
            )}

            <div className="sa-admin-card__actions">
              <button className="sa-btn sa-btn--ghost sa-btn--sm">
                <Edit3 size={14} /> Edit
              </button>
              <button className="sa-btn sa-btn--ghost sa-btn--sm">
                <Mail size={14} /> Email
              </button>
              <button
                className={`sa-btn sa-btn--sm ${admin.status === "active" ? "sa-btn--red-ghost" : "sa-btn--green-ghost"}`}
                onClick={() => toggleStatus(admin.id)}
              >
                {admin.status === "active" ? <><PowerOff size={14} /> Deactivate</> : <><Power size={14} /> Activate</>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
