import React, { useState, useEffect } from "react";
import {
  Trophy,
  Target,
  Flame,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  ArrowUpRight,
  ShieldAlert
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from "recharts";
import { useLanguage } from "../../context/LanguageContext";
import { useLearning } from "../../context/LearningContext";
import { analyticsApi } from "../../services/api";
import { analyticsData } from "../../data/analyticsData";

export function Analytics() {
  const { t, isFrench } = useLanguage();
  const { stats, examHistory } = useLearning();
  const [period, setPeriod] = useState("5months");
  const [liveData, setLiveData] = useState(null);

  useEffect(() => {
    analyticsApi.dashboard()
      .then((res) => {
        if (res.data?.data) setLiveData(res.data.data);
      })
      .catch(() => {});
  }, []);

  const displayScore     = liveData ? liveData.overall_score : stats.overallScore;
  const displayReadiness = liveData ? liveData.exam_readiness : stats.examReadiness;
  const displayStreak    = liveData ? liveData.study_streak : stats.studyStreak;
  const displayHours     = liveData ? `${liveData.study_hours ?? 0} hrs` : "24.5 hrs";
  const subjectBreakdown = liveData?.subject_progress?.length
    ? liveData.subject_progress.map((s) => ({
        subject: isFrench ? (s.name_fr || s.name_en) : s.name_en,
        score: s.value ?? 0,
        color: s.color || "#3478f6",
        questionsCount: liveData.completed_exams_count || 0,
      }))
    : analyticsData.subjectBreakdown;

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">{t("analytics.eyebrow")}</div>
          <h1>{t("analytics.title")}</h1>
          <p>{t("analytics.subtitle")}</p>
        </div>

        <div className="heading-action">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="period-select"
          >
            <option value="5months">{t("analytics.period5Months")}</option>
            <option value="30days">{t("analytics.period30Days")}</option>
            <option value="year">{t("analytics.periodYear")}</option>
          </select>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Trophy size={19} />
          </div>
          <div>
            <small>{t("dashboard.stats.overallScore")}</small>
            <strong>{displayScore}%</strong>
            <span>{liveData ? (isFrench ? "Données en direct" : "Live database score") : "+8% from last month"}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <Target size={19} />
          </div>
          <div>
            <small>{t("dashboard.stats.examReadiness")}</small>
            <strong>{displayReadiness}%</strong>
            <span style={{ color: "#10b981" }}>Predictive Diagnostic</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <Flame size={19} />
          </div>
          <div>
            <small>{t("dashboard.stats.studyStreak")}</small>
            <strong>{displayStreak} {isFrench ? "jours" : "days"}</strong>
            <span style={{ color: "#f59e0b" }}>Consistent practice</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon violet">
            <Clock3 size={19} />
          </div>
          <div>
            <small>Study Time</small>
            <strong>{displayHours}</strong>
            <span style={{ color: "#7c6cdb" }}>Recorded sessions</span>
          </div>
        </div>
      </div>

      {/* 2-Column Visual Charts */}
      <div className="analytics-grid">
        {/* Score Trajectory Area Chart */}
        <div className="panel chart-panel">
          <div className="panel-title">
            <div>
              <h3>{t("analytics.scoreOverTime")}</h3>
              <p>Historical progression across mock tests and practice sets</p>
            </div>
            <span className="chart-key">
              <i /> Score (%)
            </span>
          </div>

          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={analyticsData.scoreTrajectory}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3478f6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#3478f6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f7" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8a94a7", fontSize: 12 }}
                />
                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8a94a7", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px"
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#3478f6"
                  strokeWidth={3}
                  fill="url(#scoreFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Study Hours Bar Chart */}
        <div className="panel chart-panel">
          <div className="panel-title">
            <div>
              <h3>{t("analytics.studyHoursDist")}</h3>
              <p>Active study hours compared to daily target</p>
            </div>
          </div>

          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={analyticsData.weeklyStudyHours}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f7" />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8a94a7", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8a94a7", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    fontSize: "12px"
                  }}
                />
                <Bar dataKey="hours" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Subject Performance Breakdown Bars */}
      <div className="panel" style={{ marginTop: "16px", padding: "20px" }}>
        <h3 style={{ fontSize: "14px", fontWeight: 800, margin: "0 0 14px" }}>
          {t("analytics.subjectMastery")}
        </h3>

        <div style={{ display: "grid", gap: "16px" }}>
          {subjectBreakdown.map((subj) => (
            <div key={subj.subject}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "12px" }}>
                <span style={{ fontWeight: 600, color: "#334155" }}>{subj.subject}</span>
                <span style={{ fontWeight: 800, color: subj.color }}>
                  {subj.score}%
                </span>
              </div>
              <div className="progress-track">
                <span style={{ width: `${subj.score}%`, backgroundColor: subj.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & Weaknesses Intelligence Rows */}

      {/* Chapter Mastery Bar Chart */}
      <div className="chart-card" style={{ marginTop: "16px" }}>
        <div className="chart-card-header">
          <span className="chart-card-title">{t("analytics.chapterMastery") || "Chapter Mastery Breakdown"}</span>
          <span className="chart-badge blue">{analyticsData.chapterMastery.length} chapters</span>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={analyticsData.chapterMastery}
            layout="vertical"
            margin={{ top: 4, right: 32, left: 8, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10, fill: "#94a3b8" }} tickFormatter={(v) => `${v}%`} />
            <YAxis dataKey="chapter" type="category" width={160} tick={{ fontSize: 10, fill: "#475569" }} />
            <Tooltip
              formatter={(value) => [`${value}%`, "Mastery"]}
              contentStyle={{ fontSize: "11px", borderRadius: "8px", border: "1px solid #e2e8f0" }}
            />
            <Bar dataKey="mastery" fill="#3478f6" radius={[0, 4, 4, 0]}
              label={{ position: "right", fontSize: 10, fill: "#475569", formatter: (v) => `${v}%` }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="insight-row" style={{ marginTop: "16px" }}>
        {/* Identified Strengths */}
        <div
          className="insight-card good"
          style={{ flexDirection: "column", gap: "12px", border: "1px solid #c6f2df" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <CheckCircle2 size={20} color="#10b981" />
            <b style={{ fontSize: "13px", color: "#065f46" }}>
              {t("analytics.strongAreas")}
            </b>
          </div>
          <p style={{ fontSize: "11px", color: "#047857", margin: 0, lineHeight: 1.5 }}>
            {t("analytics.strongAreasText")}
          </p>

          <div style={{ display: "grid", gap: "8px", width: "100%", marginTop: "4px" }}>
            {analyticsData.strengths.map((str, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  border: "1px solid #d1fae5"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px" }}>
                  <b style={{ color: "#1e293b" }}>{str.title}</b>
                  <span style={{ color: "#059669", fontWeight: 700 }}>{str.accuracy}</span>
                </div>
                <small style={{ color: "#64748b", fontSize: "10px" }}>{str.summary}</small>
              </div>
            ))}
          </div>
        </div>

        {/* Needs Attention / High-Yield Weaknesses */}
        <div
          className="insight-card warn"
          style={{ flexDirection: "column", gap: "12px", border: "1px solid #fed7aa" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <AlertTriangle size={20} color="#f59e0b" />
            <b style={{ fontSize: "13px", color: "#92400e" }}>
              {t("analytics.needsAttention")}
            </b>
          </div>
          <p style={{ fontSize: "11px", color: "#b45309", margin: 0, lineHeight: 1.5 }}>
            {t("analytics.needsAttentionText")}
          </p>

          <div style={{ display: "grid", gap: "8px", width: "100%", marginTop: "4px" }}>
            {analyticsData.weaknesses.map((wk, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  border: "1px solid #ffedd5"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px" }}>
                  <b style={{ color: "#1e293b" }}>{wk.title}</b>
                  <span style={{ color: "#dc2626", fontWeight: 700 }}>{wk.accuracy}</span>
                </div>
                <small style={{ color: "#64748b", fontSize: "10px" }}>{wk.recommendation}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mandatory Disclaimer */}
      <div
        style={{
          marginTop: "20px",
          padding: "12px 16px",
          backgroundColor: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "11px",
          color: "#64748b"
        }}
      >
        <ShieldAlert size={16} color="#94a3b8" />
        <span>{t("analytics.readinessDisclaimer")}</span>
      </div>
    </section>
  );
}
