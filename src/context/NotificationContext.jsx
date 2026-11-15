import React, { createContext, useContext, useState } from "react";

const NotificationContext = createContext();

const INITIAL_NOTIFICATIONS = [
  {
    id: "notif_1",
    title: "GCE & Baccalauréat Countdown",
    message: "Registration confirmation deadline approaching. Make sure your revision calendar is up to date.",
    time: "2 hours ago",
    read: false,
    type: "alert"
  },
  {
    id: "notif_2",
    title: "New 2024 Past Papers Released",
    message: "Mathematics Paper 2 and Physics Paper 1 (GCE O Level & Probatoire) are now live with official marking guides.",
    time: "Yesterday",
    read: false,
    type: "paper"
  },
  {
    id: "notif_3",
    title: "12-Day Study Streak Active 🔥",
    message: "Impressive dedication! You are in the top 15% of active students this week.",
    time: "2 days ago",
    read: true,
    type: "achievement"
  }
];

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const showToast = (message, type = "success") => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        toast,
        showToast,
        markAsRead,
        markAllAsRead,
        clearNotification,
        isDrawerOpen,
        setIsDrawerOpen
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification must be used within a NotificationProvider");
  }
  return context;
};
