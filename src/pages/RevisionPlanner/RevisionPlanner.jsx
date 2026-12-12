import React, { useState, useEffect } from "react";
import {
  CalendarDays,
  Plus,
  CheckCircle2,
  Circle,
  CalendarCheck,
  ChevronRight,
  Trophy,
  Zap,
  FileText,
  Bot,
  Trash2,
  Clock,
  AlertCircle,
  Flag
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useLearning } from "../../context/LearningContext";
import { useNotification } from "../../context/NotificationContext";
import { revisionApi } from "../../services/api";
import { Modal } from "../../components/common/Modal";

export function RevisionPlanner() {
  const { t, isFrench } = useLanguage();
  const { tasks: localTasks, toggleTask: toggleLocalTask, addTask: addLocalTask, deleteTask: deleteLocalTask } = useLearning();
  const { showToast } = useNotification();

  const [apiTasks, setApiTasks] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskSubject, setNewTaskSubject] = useState("Mathematics");
  const [newTaskPriority, setNewTaskPriority] = useState("high");
  const [newTaskDate, setNewTaskDate] = useState("This week");

  const [activeDayIndex, setActiveDayIndex] = useState(1); // 0=Mon, 1=Tue...

  useEffect(() => {
    revisionApi.list()
      .then((res) => {
        const list = res.data?.data;
        if (Array.isArray(list)) {
          setApiTasks(list.map((item) => ({
            id:       item.id,
            title:    item.title,
            date:     item.scheduled_date || "Scheduled",
            subject:  item.subject || "General",
            priority: "medium",
            done:     Boolean(item.done),
            isRemote: true,
          })));
        }
      })
      .catch(() => {});
  }, []);

  const tasks = apiTasks !== null ? apiTasks : localTasks;

  const toggleTask = async (id) => {
    if (apiTasks !== null) {
      setApiTasks((prev) => prev.map((tk) => (tk.id === id ? { ...tk, done: !tk.done } : tk)));
      try {
        await revisionApi.toggle(id);
      } catch {}
    } else {
      toggleLocalTask(id);
    }
  };

  const deleteTask = async (id) => {
    if (apiTasks !== null) {
      setApiTasks((prev) => prev.filter((tk) => tk.id !== id));
      try {
        await revisionApi.remove(id);
      } catch {}
    } else {
      deleteLocalTask(id);
    }
  };

  const daysOfWeek = isFrench
    ? ["Lun 11", "Mar 12", "Mer 13", "Jeu 14", "Ven 15", "Sam 16", "Dim 17"]
    : ["Mon 11", "Tue 12", "Wed 13", "Thu 14", "Fri 15", "Sat 16", "Sun 17"];

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) {
      showToast("Please enter a task title", "warning");
      return;
    }
    if (apiTasks !== null) {
      try {
        const res = await revisionApi.create({
          title:   newTaskTitle.trim(),
          subject: newTaskSubject,
        });
        const created = res.data?.data;
        if (created) {
          setApiTasks((prev) => [{
            id:       created.id,
            title:    created.title,
            date:     created.scheduled_date || "Today",
            subject:  created.subject || newTaskSubject,
            priority: newTaskPriority,
            done:     false,
            isRemote: true,
          }, ...prev]);
        }
      } catch {
        addLocalTask(newTaskTitle, newTaskSubject, newTaskPriority, newTaskDate);
      }
    } else {
      addLocalTask(newTaskTitle, newTaskSubject, newTaskPriority, newTaskDate);
    }
    showToast("Revision task added! +15 Learning Points.");
    setNewTaskTitle("");
    setIsModalOpen(false);
  };

  const completedCount = tasks.filter((t) => t.done).length;
  const completionPercentage = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">{t("planner.eyebrow")}</div>
          <h1>{t("planner.title")}</h1>
          <p>{t("planner.subtitle")}</p>
        </div>

        <div className="heading-action" style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {/* Exam Countdown Widget */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "20px",
              backgroundColor: "#fee2e2",
              border: "1px solid #fecaca",
              color: "#b91c1c",
              fontSize: "11px",
              fontWeight: 800
            }}
          >
            <Clock size={14} />
            <span>42 {t("planner.examCountdown")}</span>
          </div>

          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} />
            <span>{t("planner.addTask")}</span>
          </button>
        </div>
      </div>

      {/* Interactive Weekly Calendar Strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "8px",
          marginBottom: "20px"
        }}
      >
        {daysOfWeek.map((day, idx) => {
          const isSelected = activeDayIndex === idx;
          return (
            <button
              key={idx}
              onClick={() => setActiveDayIndex(idx)}
              style={{
                padding: "12px 8px",
                borderRadius: "10px",
                border: isSelected ? "2px solid #3478f6" : "1px solid #e2e8f0",
                backgroundColor: isSelected ? "#edf3ff" : "#ffffff",
                color: isSelected ? "#2563eb" : "#475569",
                fontWeight: isSelected ? 800 : 600,
                fontSize: "12px",
                textAlign: "center",
                transition: "0.2s"
              }}
            >
              <div>{day.split(" ")[0]}</div>
              <b style={{ fontSize: "14px", display: "block", marginTop: "4px" }}>
                {day.split(" ")[1]}
              </b>
            </button>
          );
        })}
      </div>

      <div className="planner-grid">
        {/* Main Task List Panel */}
        <div className="panel task-panel">
          <div className="panel-title">
            <div>
              <h3>Daily Revision Schedule</h3>
              <p>Keep moving forward, one targeted revision block at a time.</p>
            </div>
            <span className="date-pill">
              <CalendarDays size={14} /> {daysOfWeek[activeDayIndex]}
            </span>
          </div>

          <div className="task-list">
            {tasks.map((task) => (
              <div
                className={`task-row ${task.done ? "completed" : ""}`}
                key={task.id}
                style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0" }}
              >
                <button
                  className="task-check"
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.done ? "Mark incomplete" : "Mark complete"}
                >
                  {task.done ? (
                    <CheckCircle2 size={21} color="#10b981" />
                  ) : (
                    <Circle size={21} color="#cbd5e1" />
                  )}
                </button>

                <div className="task-text" style={{ flex: 1 }}>
                  <b>{task.title}</b>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "3px" }}>
                    <small style={{ color: "#64748b" }}>{task.date} · {task.subject}</small>
                    {task.priority === "high" && (
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: 700,
                          color: "#dc2626",
                          backgroundColor: "#fee2e2",
                          padding: "1px 6px",
                          borderRadius: "4px"
                        }}
                      >
                        HIGH PRIORITY
                      </span>
                    )}
                  </div>
                </div>

                <span className={`task-status ${task.done ? "done" : ""}`}>
                  {task.done ? t("planner.completedBadge") : t("planner.todoBadge")}
                </span>

                <button
                  onClick={() => {
                    deleteTask(task.id);
                    showToast("Task removed from planner");
                  }}
                  style={{ color: "#94a3b8", background: "none", border: "none", padding: "4px" }}
                  title="Delete task"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div className="plan-progress">
            <div>
              <b>{t("planner.weeklyProgress")}</b>
              <strong>{completionPercentage}%</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: `${completionPercentage}%`, backgroundColor: "#3478f6" }} />
            </div>
          </div>
        </div>

        {/* Sidebar: Quick Study Actions & Motivational Cards */}
        <div className="planner-side">
          <div className="panel">
            <h3>{t("planner.quickActionsTitle")}</h3>

            {[
              {
                title: t("planner.takeQuiz"),
                sub: "Check your active recall",
                icon: Zap,
                page: "Exam Simulator"
              },
              {
                title: t("planner.browsePapers"),
                sub: "Practise authenticated papers",
                icon: FileText,
                page: "Past Papers"
              },
              {
                title: t("planner.askTutorAction"),
                sub: "Get step-by-step help",
                icon: Bot,
                page: "AI Tutor"
              }
            ].map((action, i) => (
              <button
                className="quick-action"
                key={i}
                onClick={() => setPage(action.page)}
              >
                <span>
                  <action.icon size={18} />
                </span>
                <div>
                  <b>{action.title}</b>
                  <small>{action.sub}</small>
                </div>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>

          <div className="tip-card">
            <div className="tip-top">
              <Trophy size={16} /> KEEP THE MOMENTUM
            </div>
            <h3>Consistency beats cramming.</h3>
            <p>
              Try a focused 35-minute Pomodoro revision session on your highest-yield priority, then take a short 5-minute break.
            </p>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t("planner.modalTitle")}
        subtitle={t("planner.modalSubtitle")}
        maxWidth="460px"
      >
        <form onSubmit={handleCreateTask} style={{ display: "grid", gap: "14px" }}>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
              Task Description
            </label>
            <input
              autoFocus
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder={t("planner.taskPlaceholder")}
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "12px"
              }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
                Subject
              </label>
              <select
                value={newTaskSubject}
                onChange={(e) => setNewTaskSubject(e.target.value)}
                style={{
                  width: "100%",
                  padding: "9px 10px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "11px"
                }}
              >
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Biology">Biology</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Literature">Literature / Français</option>
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
                {t("planner.taskPriority")}
              </label>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value)}
                style={{
                  width: "100%",
                  padding: "9px 10px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "11px"
                }}
              >
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="normal">Normal</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "5px" }}>
              {t("planner.taskDate")}
            </label>
            <input
              type="text"
              value={newTaskDate}
              onChange={(e) => setNewTaskDate(e.target.value)}
              placeholder="e.g. Today / 16 Nov"
              style={{
                width: "100%",
                padding: "9px 12px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "12px"
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "8px" }}>
            <button type="button" className="btn-outline" onClick={() => setIsModalOpen(false)}>
              {t("planner.cancel")}
            </button>
            <button type="submit" className="btn-primary">
              {t("planner.saveTask")}
            </button>
          </div>
        </form>
      </Modal>
    </section>
  );
}
