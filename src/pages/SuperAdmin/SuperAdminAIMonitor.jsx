import React, { useState } from "react";
import { Cpu, TrendingUp, AlertTriangle, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const dailyData = [
  { day: "Mon", requests: 320, cost: 0.64 }, { day: "Tue", requests: 480, cost: 0.96 },
  { day: "Wed", requests: 390, cost: 0.78 }, { day: "Thu", requests: 610, cost: 1.22 },
  { day: "Fri", requests: 520, cost: 1.04 }, { day: "Sat", requests: 280, cost: 0.56 },
  { day: "Sun", requests: 190, cost: 0.38 },
];

const topUsers = [
  { name: "Grace Tanyi",   requests: 62, quota: 100 },
  { name: "Samuel Peniel", requests: 45, quota: 100 },
  { name: "Celine Ngono",  requests: 38, quota: 100 },
  { name: "Fru Gideon",    requests: 11, quota: 20  },
];

export function SuperAdminAIMonitor() {
  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">AI Usage Monitor</h1>
          <p className="sa-page-subtitle">Track AI Tutor usage, costs, and per-user quota consumption.</p>
          <span className="sa-demo-badge">⚠ Demo Data — will sync from backend</span>
        </div>
      </div>

      <div className="sa-stats-grid sa-stats-grid--4">
        <div className="sa-stat-card">
          <div className="sa-stat-card__icon sa-stat-card__icon--violet"><Cpu size={20}/></div>
          <div className="sa-stat-card__body">
            <div className="sa-stat-card__label">Requests This Week</div>
            <div className="sa-stat-card__value">2,790</div>
          </div>
        </div>
        <div className="sa-stat-card">
          <div className="sa-stat-card__icon sa-stat-card__icon--green"><DollarSign size={20}/></div>
          <div className="sa-stat-card__body">
            <div className="sa-stat-card__label">Estimated Cost (Week)</div>
            <div className="sa-stat-card__value">\$5.58</div>
          </div>
        </div>
        <div className="sa-stat-card">
          <div className="sa-stat-card__icon sa-stat-card__icon--amber"><AlertTriangle size={20}/></div>
          <div className="sa-stat-card__body">
            <div className="sa-stat-card__label">Quota Violations</div>
            <div className="sa-stat-card__value">1</div>
          </div>
        </div>
        <div className="sa-stat-card">
          <div className="sa-stat-card__icon sa-stat-card__icon--blue"><TrendingUp size={20}/></div>
          <div className="sa-stat-card__body">
            <div className="sa-stat-card__label">Avg Requests / User</div>
            <div className="sa-stat-card__value">31</div>
          </div>
        </div>
      </div>

      <div className="sa-charts-row">
        <div className="sa-chart-card">
          <div className="sa-chart-card__header"><h3>Daily Requests</h3></div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyData} barSize={22}>
              <XAxis dataKey="day" tick={{fontSize:12,fill:"#64748b"}} axisLine={false} tickLine={false}/>
              <YAxis hide/>
              <Tooltip contentStyle={{borderRadius:10,border:"1px solid #e2e8f0",fontSize:13}}/>
              <Bar dataKey="requests" fill="#7c6cdb" radius={[6,6,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="sa-chart-card">
          <div className="sa-chart-card__header"><h3>Daily Estimated Cost (USD)</h3></div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dailyData}>
              <XAxis dataKey="day" tick={{fontSize:12,fill:"#64748b"}} axisLine={false} tickLine={false}/>
              <YAxis hide/>
              <Tooltip contentStyle={{borderRadius:10,border:"1px solid #e2e8f0",fontSize:13}}/>
              <Line type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={2} dot={{r:4,fill:"#10b981"}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="sa-activity-card">
        <div className="sa-activity-card__header"><h3>Top AI Users (This Month)</h3></div>
        <div className="sa-quota-list">
          {topUsers.map(u => (
            <div key={u.name} className="sa-quota-item">
              <div className="sa-quota-item__name">{u.name}</div>
              <div className="sa-quota-item__bar-wrap">
                <div className="sa-quota-item__bar" style={{width:`${Math.round(u.requests/u.quota*100)}%`,
                  background: u.requests/u.quota > 0.8 ? "#f43f5e" : u.requests/u.quota > 0.5 ? "#f59e0b" : "#10b981"}}/>
              </div>
              <div className="sa-quota-item__count">{u.requests} / {u.quota}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
