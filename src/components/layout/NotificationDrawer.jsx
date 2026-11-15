import React from "react";
import { X, Check, Bell, Flame, FileText, AlertCircle, Clock } from "lucide-react";
import { useNotification } from "../../context/NotificationContext";

export function NotificationDrawer() {
  const {
    notifications,
    unreadCount,
    isDrawerOpen,
    setIsDrawerOpen,
    markAsRead,
    markAllAsRead,
    clearNotification
  } = useNotification();

  if (!isDrawerOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15, 23, 42, 0.45)",
        backdropFilter: "blur(3px)",
        zIndex: 1050,
        display: "flex",
        justifyContent: "flex-end"
      }}
      onClick={() => setIsDrawerOpen(false)}
    >
      <div
        className="animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "420px",
          height: "100%",
          backgroundColor: "#ffffff",
          boxShadow: "-10px 0 35px rgba(0, 0, 0, 0.15)",
          display: "flex",
          flexDirection: "column",
          position: "relative"
        }}
      >
        {/* Drawer Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 800, color: "#14244a" }}>
                Notification Centre
              </h3>
              {unreadCount > 0 && (
                <span
                  style={{
                    backgroundColor: "#edf3ff",
                    color: "#2563eb",
                    fontSize: "11px",
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: "9999px"
                  }}
                >
                  {unreadCount} new
                </span>
              )}
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>
              Exam countdowns & learning alerts
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#3478f6",
                  background: "none",
                  border: "none",
                  padding: "4px 8px"
                }}
              >
                Mark all read
              </button>
            )}
            <button
              onClick={() => setIsDrawerOpen(false)}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                backgroundColor: "#f1f5f9",
                border: "none",
                display: "grid",
                placeItems: "center",
                color: "#64748b"
              }}
            >
              <X size={17} />
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
          {notifications.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 20px", color: "#94a3b8" }}>
              <Bell size={36} style={{ margin: "0 auto 12px", opacity: 0.5 }} />
              <p style={{ fontWeight: 600, color: "#475569" }}>You're all caught up!</p>
              <span style={{ fontSize: "12px" }}>No active notifications at the moment.</span>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {notifications.map((item) => {
                const getIcon = () => {
                  if (item.type === "achievement") return <Flame size={16} color="#f59e0b" />;
                  if (item.type === "paper") return <FileText size={16} color="#3478f6" />;
                  return <AlertCircle size={16} color="#ef4444" />;
                };

                return (
                  <div
                    key={item.id}
                    onClick={() => markAsRead(item.id)}
                    style={{
                      padding: "14px",
                      borderRadius: "12px",
                      backgroundColor: item.read ? "#ffffff" : "#f6f9fe",
                      border: item.read ? "1px solid #e2e8f0" : "1px solid #bfdbfe",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      cursor: "pointer",
                      transition: "0.2s"
                    }}
                  >
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        backgroundColor: item.read ? "#f1f5f9" : "#e0ecff",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0
                      }}
                    >
                      {getIcon()}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <b style={{ fontSize: "12px", color: "#1e293b" }}>{item.title}</b>
                        <small style={{ fontSize: "10px", color: "#94a3b8" }}>{item.time}</small>
                      </div>
                      <p style={{ fontSize: "11px", color: "#64748b", margin: "4px 0 0", lineHeight: 1.45 }}>
                        {item.message}
                      </p>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        clearNotification(item.id);
                      }}
                      style={{
                        color: "#94a3b8",
                        background: "none",
                        border: "none",
                        padding: "2px",
                        borderRadius: "4px"
                      }}
                    >
                      <X size={14} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
