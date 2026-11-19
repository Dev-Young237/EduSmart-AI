import React, { useState } from "react";
import { ShieldCheck, Search, Filter, Clock, User, Eye } from "lucide-react";

const MOCK_LOGS = [
  { id: 1, action: "user.suspend",        actor: "Super Admin",           entity: "paul.mbarga@gmail.com",        time: "2026-11-18 20:14", ip: "105.235.12.4",  severity: "warn"  },
  { id: 2, action: "admin.create",        actor: "Super Admin",           entity: "Dr. Nkemdirim Chukwu",         time: "2026-11-18 17:30", ip: "105.235.12.4",  severity: "info"  },
  { id: 3, action: "paper.publish",       actor: "Dr. Nkemdirim Chukwu", entity: "BEPC Maths 2024",              time: "2026-11-18 14:08", ip: "197.231.45.9",  severity: "info"  },
  { id: 4, action: "auth.login_failed",   actor: "unknown",               entity: "hacker@evil.com (5 attempts)", time: "2026-11-18 11:52", ip: "91.108.4.0",    severity: "critical" },
  { id: 5, action: "user.register",       actor: "System",                entity: "amina.fongue@gmail.com",       time: "2026-11-18 09:00", ip: "105.235.88.1",  severity: "info"  },
  { id: 6, action: "ai.quota_exceeded",   actor: "System",                entity: "User ID #1047",                time: "2026-11-17 22:40", ip: "—",             severity: "warn"  },
  { id: 7, action: "settings.updated",    actor: "Super Admin",           entity: "Platform language settings",   time: "2026-11-17 16:15", ip: "105.235.12.4",  severity: "info"  },
  { id: 8, action: "user.reactivate",     actor: "Super Admin",           entity: "grace.tanyi@yahoo.com",        time: "2026-11-16 10:00", ip: "105.235.12.4",  severity: "info"  },
];

const SEV = {
  info:     { cls: "sa-badge--blue",   label: "Info"     },
  warn:     { cls: "sa-badge--amber",  label: "Warning"  },
  critical: { cls: "sa-badge--red",    label: "Critical" },
};

export function SuperAdminAuditLogs() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = MOCK_LOGS.filter(l => {
    const q = search.toLowerCase();
    const matchQ = l.action.includes(q) || l.actor.toLowerCase().includes(q) || l.entity.toLowerCase().includes(q);
    const matchF = filter === "all" || l.severity === filter;
    return matchQ && matchF;
  });

  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">Audit Logs</h1>
          <p className="sa-page-subtitle">Track all privileged actions on the platform. Immutable once written.</p>
          <span className="sa-demo-badge">⚠ Demo Data — will sync from backend</span>
        </div>
      </div>

      <div className="sa-toolbar">
        <div className="sa-search">
          <Search size={16} className="sa-search__icon" />
          <input className="sa-search__input" placeholder="Search action, actor, entity…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="sa-filter-group">
          {["all","info","warn","critical"].map(s => (
            <button key={s}
              className={`sa-filter-btn ${filter === s ? "sa-filter-btn--active" : ""}`}
              onClick={() => setFilter(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="sa-table-wrap">
        <table className="sa-table">
          <thead>
            <tr><th>Action</th><th>Actor</th><th>Entity / Target</th><th>Severity</th><th>IP Address</th><th>Time</th></tr>
          </thead>
          <tbody>
            {filtered.map(log => (
              <tr key={log.id} className="sa-table__row">
                <td><code className="sa-code">{log.action}</code></td>
                <td className="sa-table__muted">{log.actor}</td>
                <td>{log.entity}</td>
                <td><span className={`sa-badge ${SEV[log.severity].cls}`}>{SEV[log.severity].label}</span></td>
                <td className="sa-table__muted">{log.ip}</td>
                <td className="sa-table__muted"><Clock size={12} style={{verticalAlign:"middle",marginRight:4}}/>{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="sa-empty"><ShieldCheck size={32}/><p>No logs match.</p></div>}
      </div>
    </div>
  );
}
