import React, { useState, useEffect } from "react";
import {
  Users, TrendingUp, Cpu, BookOpen, FileText,
  Activity, AlertTriangle, CheckCircle2, Clock,
  ArrowUpRight, BarChart3, Globe, Zap
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { adminApi } from "../../services/api";

const registrationData = [
  { month: "Jun", students: 12 }, { month: "Jul", students: 28 },
  { month: "Aug", students: 45 }, { month: "Sep", students: 110 },
  { month: "Oct", students: 180 }, { month: "Nov", students: 240 },
];

const aiUsageData = [
  { day: "Mon", requests: 320 }, { day: "Tue", requests: 480 },
  { day: "Wed", requests: 390 }, { day: "Thu", requests: 610 },
  { day: "Fri", requests: 520 }, { day: "Sat", requests: 280 },
  { day: "Sun", requests: 190 },
];

const recentActivity = [
  { id: 1, type: "user_registered",   text: "New student registered: Amina Fongue",         time: "2 min ago",  icon: Users,        color: "green" },
  { id: 2, type: "paper_published",   text: "Past paper published: BEPC Maths 2024",         time: "18 min ago", icon: FileText,     color: "blue" },
  { id: 3, type: "account_suspended", text: "Account suspended: paul.mbarga@gmail.com",      time: "1 hr ago",   icon: AlertTriangle, color: "amber" },
  { id: 4, type: "ai_quota_hit",      text: "AI quota reached for user ID #1047",            time: "2 hr ago",   icon: Cpu,          color: "violet" },
  { id: 5, type: "admin_created",     text: "Academic Admin created: Dr. Nkemdirim",         time: "3 hr ago",   icon: CheckCircle2, color: "green" },
];

function StatCard({ icon: Icon, label, value, sub, color = "blue", trend }) {
  return (
    <div className="sa-stat-card">
      <div className={`sa-stat-card__icon sa-stat-card__icon--${color}`}>
        <Icon size={20} />
      </div>
      <div className="sa-stat-card__body">
        <div className="sa-stat-card__label">{label}</div>
        <div className="sa-stat-card__value">{value}</div>
        {sub && <div className="sa-stat-card__sub">{sub}</div>}
      </div>
      {trend && (
        <div className={`sa-stat-card__trend ${trend > 0 ? "sa-stat-card__trend--up" : "sa-stat-card__trend--down"}`}>
          <ArrowUpRight size={14} />
          <span>{Math.abs(trend)}%</span>
        </div>
      )}
    </div>
  );
}

export function SuperAdminOverview() {
  const [liveStats, setLiveStats] = useState(null);

  useEffect(() => {
    adminApi.stats()
      .then((res) => {
        if (res.data?.data) setLiveStats(res.data.data);
      })
      .catch(() => {});
  }, []);

  const activityItems = liveStats?.recent_users?.length
    ? liveStats.recent_users.map((u) => ({
        id: u.id,
        text: `${u.name} (${u.email}) — ${u.role}${u.verified ? " · Verified" : " · Pending"}`,
        time: u.created_at || "Recently",
        icon: Users,
        color: u.verified ? "green" : "amber",
      }))
    : recentActivity;

  return (
    <div className="sa-overview">
      <div className="sa-page-header">
        <h1 className="sa-page-title">Platform Overview</h1>
        <p className="sa-page-subtitle">
          {liveStats
            ? "Live platform statistics connected to your Laravel database."
            : "Real-time platform statistics and activity — data will connect to backend API."}
        </p>
        {!liveStats && (
          <span className="sa-demo-badge">⚠ Demo Data — Backend integration pending</span>
        )}
      </div>

      {/* KPI Cards */}
      <div className="sa-stats-grid">
        <StatCard icon={Users}    label="Total Registered Users"  value={liveStats ? String(liveStats.total_users) : "1,247"}  sub={liveStats ? `${liveStats.verified_users} verified` : "+240 this month"}   color="blue"   trend={24} />
        <StatCard icon={Activity} label="Active Students (30d)"   value={liveStats ? String(liveStats.active_students) : "892"}    sub={liveStats ? "Registered student accounts" : "71.5% of users"}    color="green"  trend={12} />
        <StatCard icon={Cpu}      label="AI Requests (total)"     value={liveStats ? String(liveStats.ai_requests) : "12,480"} sub={liveStats ? `${liveStats.total_tokens} tokens used` : "Avg 1,780/day"}      color="violet" trend={8}  />
        <StatCard icon={BookOpen} label="Exams Completed"          value={liveStats ? String(liveStats.exams_completed) : "3,614"}  sub="All time"           color="amber"  trend={15} />
        <StatCard icon={FileText} label="Past Papers Available"    value={liveStats ? String(liveStats.past_papers) : "6"}      sub="Upload more via Academic Admin" color="blue" />
        <StatCard icon={Globe}    label="Supported Exam Systems"   value="5"      sub="GCE O/A, BEPC, Prob, Bacc" color="green" />
      </div>

      {/* Charts */}
      <div className="sa-charts-row">
        <div className="sa-chart-card">
          <div className="sa-chart-card__header">
            <h3>Student Registrations</h3>
            <span className="sa-chart-card__period">Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={registrationData}>
              <defs>
                <linearGradient id="regGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3478f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3478f6" stopOpacity={0}    />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 13 }} />
              <Area type="monotone" dataKey="students" stroke="#3478f6" strokeWidth={2} fill="url(#regGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="sa-chart-card">
          <div className="sa-chart-card__header">
            <h3>AI Requests (This Week)</h3>
            <span className="sa-chart-card__period">Daily breakdown</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={aiUsageData} barSize={22}>
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 13 }} />
              <Bar dataKey="requests" fill="#7c6cdb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="sa-activity-card">
        <div className="sa-activity-card__header">
          <h3>Recent Platform Activity</h3>
          <button className="sa-link">View all audit logs →</button>
        </div>
        <div className="sa-activity-list">
          {activityItems.map(item => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="sa-activity-item">
                <div className={`sa-activity-item__icon sa-activity-item__icon--${item.color}`}>
                  <Icon size={15} />
                </div>
                <div className="sa-activity-item__text">{item.text}</div>
                <div className="sa-activity-item__time">
                  <Clock size={12} /> {item.time}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
