import React, { createContext, useContext, useState, useEffect } from "react";

const LearningContext = createContext();

const INITIAL_TASKS = [
  {
    id: "tsk_1",
    title: "Revise quadratic equations factorization and formula method",
    date: "Today",
    subject: "Mathematics",
    priority: "high",
    done: false
  },
  {
    id: "tsk_2",
    title: "Study cell biology: Mitosis vs Meiosis stages",
    date: "Tomorrow",
    subject: "Biology",
    priority: "medium",
    done: false
  },
  {
    id: "tsk_3",
    title: "Practice GCE O Level 2023 Mathematics Paper 1",
    date: "15 Nov",
    subject: "Mathematics",
    priority: "high",
    done: true
  },
  {
    id: "tsk_4",
    title: "Review physics kinematics equations and free-fall problems",
    date: "16 Nov",
    subject: "Physics",
    priority: "medium",
    done: false
  },
  {
    id: "tsk_5",
    title: "Rédiger une dissertation littéraire sur Les Soleils des Indépendances",
    date: "18 Nov",
    subject: "Literature in English / Littérature",
    priority: "normal",
    done: false
  }
];

export function LearningProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("edusmart_tasks");
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [savedPapers, setSavedPapers] = useState(() => {
    const saved = localStorage.getItem("edusmart_saved_papers");
    return saved ? JSON.parse(saved) : ["gce_o_math_2023", "bepc_math_2024"];
  });

  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = localStorage.getItem("edusmart_completed_lessons");
    return saved ? JSON.parse(saved) : ["m1_l1", "m1_l2", "b1_l1"];
  });

  const [bookmarkedLessons, setBookmarkedLessons] = useState(() => {
    const saved = localStorage.getItem("edusmart_bookmarked_lessons");
    return saved ? JSON.parse(saved) : ["m1_l3"];
  });

  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem("edusmart_stats");
    return saved ? JSON.parse(saved) : {
      overallScore: 85,
      examReadiness: 72,
      studyStreak: 12,
      learningPoints: 2450,
      completedExamsCount: 6
    };
  });

  const [examHistory, setExamHistory] = useState(() => {
    const saved = localStorage.getItem("edusmart_exam_history");
    return saved ? JSON.parse(saved) : [
      {
        id: "exh_1",
        title: "GCE O Level Mathematics Paper 1 Mock",
        score: 80,
        total: 100,
        date: "2024-11-10",
        duration: "01:14:20",
        grade: "A (Distinction)"
      },
      {
        id: "exh_2",
        title: "BEPC Épreuve de Mathématiques (Session Blanche)",
        score: 16.5,
        total: 20,
        date: "2024-11-04",
        duration: "01:45:00",
        grade: "Très Bien"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("edusmart_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("edusmart_saved_papers", JSON.stringify(savedPapers));
  }, [savedPapers]);

  useEffect(() => {
    localStorage.setItem("edusmart_completed_lessons", JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem("edusmart_bookmarked_lessons", JSON.stringify(bookmarkedLessons));
  }, [bookmarkedLessons]);

  useEffect(() => {
    localStorage.setItem("edusmart_stats", JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem("edusmart_exam_history", JSON.stringify(examHistory));
  }, [examHistory]);

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const addTask = (title, subject = "General", priority = "medium", date = "This week") => {
    if (!title.trim()) return;
    const newTask = {
      id: "tsk_" + Date.now(),
      title: title.trim(),
      date,
      subject,
      priority,
      done: false
    };
    setTasks(prev => [newTask, ...prev]);
    // Award 15 points
    setStats(prev => ({ ...prev, learningPoints: prev.learningPoints + 15 }));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const toggleSavePaper = (paperId) => {
    setSavedPapers(prev =>
      prev.includes(paperId)
        ? prev.filter(id => id !== paperId)
        : [...prev, paperId]
    );
  };

  const toggleCompleteLesson = (lessonId) => {
    setCompletedLessons(prev => {
      const exists = prev.includes(lessonId);
      if (exists) {
        return prev.filter(id => id !== lessonId);
      } else {
        // Award points
        setStats(s => ({ ...s, learningPoints: s.learningPoints + 50 }));
        return [...prev, lessonId];
      }
    });
  };

  const toggleBookmarkLesson = (lessonId) => {
    setBookmarkedLessons(prev =>
      prev.includes(lessonId)
        ? prev.filter(id => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const recordExamResult = (result) => {
    setExamHistory(prev => [result, ...prev]);
    setStats(prev => ({
      ...prev,
      learningPoints: prev.learningPoints + 120,
      completedExamsCount: prev.completedExamsCount + 1,
      examReadiness: Math.min(98, Math.max(50, Math.round((prev.examReadiness * 3 + (result.score / result.total) * 100) / 4)))
    }));
  };

  return (
    <LearningContext.Provider
      value={{
        tasks,
        savedPapers,
        completedLessons,
        bookmarkedLessons,
        stats,
        examHistory,
        toggleTask,
        addTask,
        deleteTask,
        toggleSavePaper,
        toggleCompleteLesson,
        toggleBookmarkLesson,
        recordExamResult
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export const useLearning = () => {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error("useLearning must be used within a LearningProvider");
  }
  return context;
};
