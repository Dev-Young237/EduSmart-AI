import React from "react";
import { BookOpen, FileText, HelpCircle, Layers, CheckSquare, TrendingUp, Clock } from "lucide-react";

const stats = [
  { label: "Subjects",         value: "12",  icon: Layers,      color: "blue"   },
  { label: "Chapters",         value: "48",  icon: BookOpen,    color: "teal"   },
  { label: "Past Papers",      value: "6",   icon: FileText,    color: "violet" },
  { label: "Questions",        value: "84",  icon: HelpCircle,  color: "amber"  },
  { label: "Courses",          value: "4",   icon: BookOpen,    color: "green"  },
  { label: "Pending Review",   value: "3",   icon: CheckSquare, color: "red"    },
];

const recentContent = [
  { type: "Paper",    name: "BEPC Maths 2024",              status: "published", time: "2h ago"     },
  { type: "Question", name: "Quadratic Equations — MCQ #12", status: "draft",    time: "5h ago"     },
  { type: "Lesson",   name: "1.3 Word Problems (Maths)",    status: "published", time: "Yesterday"  },
  { type: "Course",   name: "Biology & Human Physiology",    status: "published", time: "3 days ago" },
];

export function AcademicOverview() {
  return (
    <div className="sa-overview">
      <div className="sa-page-header">
        <h1 className="sa-page-title">Academic Overview</h1>
        <p className="sa-page-subtitle">Content statistics and recent activity across all educational materials.</p>
        <span className="sa-demo-badge">⚠ Demo Data — will sync from backend</span>
      </div>

      <div className="sa-stats-grid">
        {stats.map(s => (
          <div key={s.label} className="sa-stat-card">
            <div className={`sa-stat-card__icon sa-stat-card__icon--${s.color}`}>
              <s.icon size={20}/>
            </div>
            <div className="sa-stat-card__body">
              <div className="sa-stat-card__label">{s.label}</div>
              <div className="sa-stat-card__value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="sa-activity-card">
        <div className="sa-activity-card__header">
          <h3>Recent Content Activity</h3>
        </div>
        <div className="sa-activity-list">
          {recentContent.map((item, i) => (
            <div key={i} className="sa-activity-item">
              <span className={`sa-tag sa-tag--${item.status === "published" ? "green" : "amber"}`}>{item.type}</span>
              <div className="sa-activity-item__text">{item.name}</div>
              <span className={`sa-badge ${item.status === "published" ? "sa-badge--green" : "sa-badge--amber"}`}>
                {item.status}
              </span>
              <div className="sa-activity-item__time"><Clock size={12}/>{item.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
