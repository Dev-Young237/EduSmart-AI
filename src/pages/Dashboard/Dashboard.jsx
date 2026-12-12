import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  BookOpen,
  Trophy,
  Target,
  Flame,
  Zap,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  CalendarCheck,
  Play,
  Timer,
  Bot,
  Lightbulb,
  FileText,
  RefreshCw
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useLearning } from "../../context/LearningContext";
import { analyticsApi } from "../../services/api";
import { coursesData } from "../../data/coursesData";

// ── Demo data fallback — shown when backend is not yet live ──────────
const DEMO_PROGRESS_SUBJECTS_EN = [
  { name: "Mathematics",     value: 88, color: "#3478f6" },
  { name: "Biology",         value: 76, color: "#10b981" },
  { name: "Physics",         value: 70, color: "#f59e0b" },
  { name: "English Language",value: 82, color: "#7c6cdb" },
];
const DEMO_PROGRESS_SUBJECTS_FR = [
  { name: "Mathématiques",   value: 88, color: "#3478f6" },
  { name: "Sciences (SVT)", value: 76, color: "#10b981" },
  { name: "Physique-Chimie", value: 70, color: "#f59e0b" },
  { name: "Français",        value: 82, color: "#7c6cdb" },
];

export function Dashboard() {
  const navigate = useNavigate();
  const { t, isFrench } = useLanguage();
  const { user } = useAuth();
  const { tasks, stats, toggleTask } = useLearning();

  // ── API-ready state (populated from backend when live) ────────────────
  const [apiStats, setApiStats]       = useState(null);  // null = use context stats
  const [apiSubjects, setApiSubjects] = useState(null);
  const [weakTopics, setWeakTopics]   = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [usingDemo, setUsingDemo]     = useState(false);

  const fetchStats = async () => {
    try {
      const res = await analyticsApi.dashboard();
      const d = res.data?.data;
      if (d) {
        setApiStats({
          overallScore:   d.overall_score ?? 0,
          examReadiness:  d.exam_readiness ?? 0,
          studyStreak:    d.study_streak ?? 0,
          learningPoints: d.learning_points ?? 0,
        });
        if (Array.isArray(d.subject_progress) && d.subject_progress.length > 0) {
          setApiSubjects(d.subject_progress);
        }
        setWeakTopics(d.weak_topics || []);
        setUsingDemo(false);
        return;
      }
      setUsingDemo(true);
    } catch {
      setUsingDemo(true);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchStats();
    setIsRefreshing(false);
  };

  const progressSubjects = apiSubjects
    ? apiSubjects.map((s) => ({
        name:  isFrench ? (s.name_fr || s.name_en) : s.name_en,
        value: s.value ?? 0,
        color: s.color || "#3478f6",
      }))
    : (isFrench ? DEMO_PROGRESS_SUBJECTS_FR : DEMO_PROGRESS_SUBJECTS_EN);
  const displayStats = apiStats || stats;
  const recentCourses = coursesData.slice(0, 3);

  // ── Navigation helpers (replaces old setPage prop) ────────────────────
  const goTo = (path) => navigate(path);

  return (
    <section className="page-section">
      {/* Demo Data Notice */}
      {usingDemo && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 14px",
            backgroundColor: "#fffbeb",
            border: "1px solid #fde68a",
            borderRadius: "8px",
            marginBottom: "16px",
            fontSize: "11px",
            color: "#92400e",
            fontWeight: 600,
          }}
        >
          <span>⚠</span>
          <span>
            {isFrench
              ? "Données de démonstration — les statistiques réelles se chargeront après la connexion au backend."
              : "Demo data — real statistics will load once the backend is connected."}
          </span>
          <button
            onClick={handleRefresh}
            style={{
              marginLeft: "auto",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#d97706",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "11px",
              fontWeight: 700,
            }}
            disabled={isRefreshing}
          >
            <RefreshCw size={12} style={{ animation: isRefreshing ? "spin 1s linear infinite" : "none" }} />
            {isFrench ? "Actualiser" : "Refresh"}
          </button>
        </div>
      )}

      {/* Personalized Welcome Banner */}
      <div className="welcome-banner">
        <div>
          <div className="welcome-kicker">
            <Sparkles size={14} />
            <span>{t("dashboard.welcomeKicker")}</span>
          </div>
          <h1>
            {t("dashboard.greeting")}, {user?.name ? user.name.split(" ")[0] : "Samuel"}{" "}
            <span>✦</span>
          </h1>
          <p>{t("dashboard.welcomeSub")}</p>
          <div className="welcome-actions">
            <button className="btn-white" onClick={() => goTo("/courses")}>
              {t("dashboard.continueLearning")} <ArrowUpRight size={15} />
            </button>
            <button className="banner-link" onClick={() => goTo("/ai-tutor")}>
              {t("dashboard.askTutor")} <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <div className="banner-illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="book-stack">
            <BookOpen size={58} />
            <Sparkles className="book-spark" size={21} />
          </div>
          <div className="floating-bubble bubble-a">A+</div>
          <div className="floating-bubble bubble-b">
            <Trophy size={18} />
          </div>
        </div>
      </div>

      {/* AI Personalized Learning Insights Panel */}
      <div
        style={{
          marginTop: "18px",
          background: "linear-gradient(135deg, #f0f7ff, #eef2ff)",
          border: "1px solid #c7d9fc",
          borderRadius: "14px",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
          boxShadow: "0 2px 10px rgba(52, 120, 246, 0.05)"
        }}
      >
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            backgroundColor: "#ffffff",
            color: "#3478f6",
            display: "grid",
            placeItems: "center",
            boxShadow: "0 2px 6px rgba(52, 120, 246, 0.15)",
            flexShrink: 0
          }}
        >
          <Lightbulb size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <b style={{ fontSize: "12px", color: "#1e3a8a", display: "flex", alignItems: "center", gap: "6px" }}>
            <span>{t("dashboard.aiInsightsTitle")}</span>
            <span style={{ fontSize: "9px", background: "#dbeafe", color: "#1d4ed8", padding: "1px 6px", borderRadius: "4px" }}>
              Adaptive Recommendation
            </span>
          </b>
          <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#3b82f6", lineHeight: 1.5 }}>
            {weakTopics.length > 0
              ? (isFrench
                  ? `Sujets prioritaires détectés (${weakTopics.map(w => w.name_fr || w.name_en).join(", ")}). Pratiquez-les avec le Tuteur IA pour augmenter votre score.`
                  : `Weak topics detected: ${weakTopics.map(w => w.name_en).join(", ")}. Practice these with the AI Tutor to boost your exam readiness.`)
              : t("dashboard.aiInsightsText")}
          </p>
        </div>
        <button
          onClick={() => goTo("/ai-tutor")}
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #bfdbfe",
            color: "#2563eb",
            padding: "8px 14px",
            borderRadius: "8px",
            fontSize: "11px",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: "5px",
            whiteSpace: "nowrap"
          }}
        >
          <Bot size={14} />
          <span>{isFrench ? "Discuter avec le tuteur" : "Discuss with Tutor"}</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Trophy size={19} />
          </div>
          <div>
            <small>{t("dashboard.stats.overallScore")}</small>
            <strong>{displayStats.overallScore}%</strong>
            <span>{t("dashboard.stats.scoreNote")}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <Target size={19} />
          </div>
          <div>
            <small>{t("dashboard.stats.examReadiness")}</small>
            <strong>{displayStats.examReadiness}%</strong>
            <span style={{ color: "#10b981" }}>{t("dashboard.stats.readinessNote")}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <Flame size={19} />
          </div>
          <div>
            <small>{t("dashboard.stats.studyStreak")}</small>
            <strong>{displayStats.studyStreak} {isFrench ? "jours" : "days"}</strong>
            <span style={{ color: "#f59e0b" }}>{t("dashboard.stats.streakNote")}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon violet">
            <Zap size={19} />
          </div>
          <div>
            <small>{t("dashboard.stats.points")}</small>
            <strong>{displayStats.learningPoints.toLocaleString()}</strong>
            <span style={{ color: "#7c6cdb" }}>{t("dashboard.stats.pointsNote")}</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Subject Progress Panel */}
        <div className="panel progress-panel">
          <div className="panel-title">
            <div>
              <h3>{t("dashboard.learningProgress")}</h3>
              <p>{t("dashboard.trackProgress")}</p>
            </div>
            <button className="text-link" onClick={() => goTo("/analytics")}>
              {t("dashboard.viewAnalytics")} <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="subject-progress">
            {progressSubjects.map((p) => (
              <div className="subject-row" key={p.name}>
                <div className="subject-label">
                  <span className="subject-dot" style={{ background: p.color }} />
                  {p.name}
                </div>
                <div className="progress-track">
                  <span style={{ width: `${p.value}%`, background: p.color }} />
                </div>
                <b>{p.value}%</b>
              </div>
            ))}
          </div>

          <div className="progress-foot">
            <span>
              <CheckCircle2 size={15} />
              {isFrench
                ? "Excellente progression en Mathématiques !"
                : "You're excelling in Mathematics problem solving!"}
            </span>
            <button onClick={() => goTo("/knowledge-map")}>
              <span>{isFrench ? "Voir la carte de maîtrise" : "Explore Knowledge Map"}</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Upcoming Tasks Panel */}
        <div className="panel tasks-panel">
          <div className="panel-title">
            <div>
              <h3>{t("dashboard.tasksTitle")}</h3>
              <p>{t("dashboard.tasksSub")}</p>
            </div>
            <button className="text-link" onClick={() => goTo("/revision-planner")}>
              {t("dashboard.viewAllTasks")} <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ marginTop: "12px", display: "grid", gap: "10px" }}>
            {tasks.slice(0, 3).map((tItem, i) => (
              <div
                key={tItem.id || i}
                onClick={() => toggleTask(tItem.id)}
                className="upcoming-task"
                style={{ cursor: "pointer", opacity: tItem.done ? 0.6 : 1 }}
              >
                <span className={`task-icon task-${i % 3}`}>
                  <CalendarCheck size={16} />
                </span>
                <div>
                  <b style={{ textDecoration: tItem.done ? "line-through" : "none" }}>
                    {tItem.title}
                  </b>
                  <small>{tItem.date} · {tItem.subject || "General"}</small>
                </div>
                <CheckCircle2
                  size={16}
                  color={tItem.done ? "#10b981" : "#cbd5e1"}
                  style={{ marginLeft: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Continue Learning Course Cards */}
      <div className="section-row">
        <div>
          <h2>{t("dashboard.pickUp")}</h2>
          <p>{t("dashboard.pickUpSub")}</p>
        </div>
        <button className="text-link" onClick={() => goTo("/courses")}>
          {t("dashboard.allCourses")} <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="continue-grid">
        {recentCourses.map((c) => (
          <div className="continue-card" key={c.id}>
            <div className={`continue-icon ${c.tone}`}>{c.emoji}</div>
            <div className="continue-info">
              <b>{c.name}</b>
              <small>{c.progress}% complete · {c.totalLessons} lessons</small>
              <div className="mini-progress">
                <span style={{ width: `${c.progress}%` }} />
              </div>
            </div>
            <button
              onClick={() => goTo("/courses")}
              aria-label={`Continue ${c.name}`}
            >
              <Play size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* Bottom Practice Exam Call to Action */}
      <div className="bottom-cta">
        <div className="cta-icon">
          <Timer size={22} />
        </div>
        <div>
          <b>{t("dashboard.readyTest")}</b>
          <p>{t("dashboard.readyTestSub")}</p>
        </div>
        <button className="btn-primary" onClick={() => goTo("/exam-simulator")}>
          <span>{t("dashboard.startPractice")}</span>
          <ArrowUpRight size={15} />
        </button>
      </div>
    </section>
  );
}
