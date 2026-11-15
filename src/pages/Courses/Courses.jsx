import React, { useState } from "react";
import {
  BookOpen,
  Search,
  Clock3,
  ArrowUpRight,
  ChevronRight,
  CheckCircle2,
  Bookmark,
  Play,
  FileText,
  Award,
  Video,
  ChevronLeft,
  Sparkles,
  HelpCircle,
  Lightbulb
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useLearning } from "../../context/LearningContext";
import { useNotification } from "../../context/NotificationContext";
import { coursesData } from "../../data/coursesData";
import { MathRenderer } from "../../components/common/MathRenderer";

export function Courses({ setPage }) {
  const { t, isFrench } = useLanguage();
  const { completedLessons, bookmarkedLessons, toggleCompleteLesson, toggleBookmarkLesson } = useLearning();
  const { showToast } = useNotification();

  const [courseSearch, setCourseSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);

  // Comprehension Quiz state within a lesson
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const filteredCourses = coursesData.filter(
    (c) =>
      c.name.toLowerCase().includes(courseSearch.toLowerCase()) ||
      c.desc.toLowerCase().includes(courseSearch.toLowerCase()) ||
      c.subject.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const handleOpenCourse = (course) => {
    setSelectedCourse(course);
    // Open first lesson by default
    if (course.chapters[0] && course.chapters[0].lessons[0]) {
      setSelectedLesson(course.chapters[0].lessons[0]);
      setQuizAnswer(null);
      setQuizSubmitted(false);
    }
  };

  const handleSelectLesson = (lesson) => {
    setSelectedLesson(lesson);
    setQuizAnswer(null);
    setQuizSubmitted(false);
  };

  return (
    <section className="page-section">
      {!selectedCourse ? (
        /* COURSE CATALOGUE VIEW */
        <>
          <div className="page-heading">
            <div>
              <div className="eyebrow">{t("courses.eyebrow")}</div>
              <h1>{t("courses.title")}</h1>
              <p>{t("courses.subtitle")}</p>
            </div>
          </div>

          <div className="course-toolbar">
            <div className="search-field">
              <Search size={16} />
              <input
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder={t("courses.searchPlaceholder")}
              />
            </div>
            <span className="muted">
              {t("courses.availableCount", { count: filteredCourses.length })}
            </span>
          </div>

          <div className="course-grid">
            {filteredCourses.map((c) => (
              <div className="course-card" key={c.id}>
                <div className={`course-art ${c.tone}`}>
                  <span>{c.emoji}</span>
                  <small>EDUSMART LEARNING</small>
                </div>

                <div className="course-body">
                  <div className="course-kicker">{c.level}</div>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>

                  <div className="course-meta">
                    <span>
                      <BookOpen size={14} /> {c.totalLessons} {t("courses.lessons")}
                    </span>
                    <span>
                      <Clock3 size={14} /> {c.time}
                    </span>
                  </div>

                  <div className="mini-progress">
                    <span style={{ width: `${c.progress}%` }} />
                  </div>

                  <div className="course-bottom">
                    <small>{c.progress}% {t("courses.completed")}</small>
                    <button onClick={() => handleOpenCourse(c)}>
                      <span>{t("courses.continueBtn")}</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* COURSE DETAIL & LESSON VIEWER */
        <div style={{ display: "grid", gap: "18px" }}>
          {/* Back button header */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              className="btn-outline"
              onClick={() => setSelectedCourse(null)}
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              <ChevronLeft size={16} />
              <span>All Courses</span>
            </button>
            <h2 style={{ fontFamily: "Manrope", fontSize: "20px", fontWeight: 800, margin: 0 }}>
              {selectedCourse.name}
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.8fr) minmax(280px, 0.9fr)",
              gap: "20px"
            }}
            className="course-viewer-layout"
          >
            {/* Left: Active Lesson Viewer */}
            {selectedLesson ? (
              <div className="panel" style={{ padding: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                  <div>
                    <span style={{ fontSize: "10px", fontWeight: 800, color: "#2563eb", letterSpacing: "1px" }}>
                      LESSON VIEWER · {selectedLesson.duration}
                    </span>
                    <h2 style={{ fontSize: "20px", fontWeight: 800, margin: "6px 0" }}>
                      {selectedLesson.title}
                    </h2>
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={() => {
                        toggleBookmarkLesson(selectedLesson.id);
                        showToast(
                          bookmarkedLessons.includes(selectedLesson.id)
                            ? "Lesson removed from bookmarks"
                            : t("courses.bookmarked")
                        );
                      }}
                      className="btn-outline"
                      style={{
                        padding: "6px 10px",
                        color: bookmarkedLessons.includes(selectedLesson.id) ? "#3478f6" : "#64748b"
                      }}
                    >
                      <Bookmark size={15} fill={bookmarkedLessons.includes(selectedLesson.id) ? "#3478f6" : "none"} />
                    </button>

                    <button
                      onClick={() => {
                        toggleCompleteLesson(selectedLesson.id);
                        showToast(
                          completedLessons.includes(selectedLesson.id)
                            ? "Lesson marked incomplete"
                            : "Lesson completed! +50 Learning Points awarded."
                        );
                      }}
                      className="btn-primary"
                      style={{
                        backgroundColor: completedLessons.includes(selectedLesson.id) ? "#10b981" : "#3478f6",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px"
                      }}
                    >
                      <CheckCircle2 size={15} />
                      <span>
                        {completedLessons.includes(selectedLesson.id)
                          ? t("courses.completedLesson")
                          : t("courses.markComplete")}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Simulated High-Res Video / Diagram Player */}
                <div
                  style={{
                    height: "220px",
                    background: "linear-gradient(135deg, #1e293b, #0f172a)",
                    borderRadius: "12px",
                    display: "grid",
                    placeItems: "center",
                    color: "#ffffff",
                    position: "relative",
                    overflow: "hidden",
                    marginBottom: "20px"
                  }}
                >
                  <div style={{ textAlign: "center", zIndex: 1 }}>
                    <div
                      style={{
                        width: "54px",
                        height: "54px",
                        borderRadius: "50%",
                        backgroundColor: "rgba(52, 120, 246, 0.9)",
                        display: "grid",
                        placeItems: "center",
                        margin: "0 auto 10px",
                        cursor: "pointer",
                        boxShadow: "0 0 20px rgba(52, 120, 246, 0.5)"
                      }}
                      onClick={() => showToast("Streaming lesson video player...")}
                    >
                      <Play size={24} fill="#ffffff" style={{ marginLeft: "3px" }} />
                    </div>
                    <b style={{ fontSize: "14px" }}>Watch Video Explanation</b>
                    <p style={{ fontSize: "11px", color: "#94a3b8", margin: "4px 0 0" }}>
                      Curriculum-aligned worked examples with teacher audio
                    </p>
                  </div>
                </div>

                {/* Learning Objectives */}
                <div
                  style={{
                    backgroundColor: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                    padding: "16px",
                    marginBottom: "20px"
                  }}
                >
                  <h4 style={{ fontSize: "12px", fontWeight: 800, margin: "0 0 10px", color: "#1e293b" }}>
                    {t("courses.learningObjectives")}
                  </h4>
                  <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12px", color: "#475569", lineHeight: 1.6 }}>
                    {selectedLesson.objectives.map((obj, i) => (
                      <li key={i}>{obj}</li>
                    ))}
                  </ul>
                </div>

                {/* Written Lesson Content */}
                <div style={{ lineHeight: 1.7, fontSize: "13px", color: "#334155", marginBottom: "24px" }}>
                  <p>{selectedLesson.summary}</p>
                </div>

                {/* Quick Comprehension Check Quiz */}
                {selectedLesson.quiz && (
                  <div
                    style={{
                      border: "1px solid #c7d9fc",
                      backgroundColor: "#f0f7ff",
                      borderRadius: "12px",
                      padding: "18px"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                      <Lightbulb size={17} color="#2563eb" />
                      <b style={{ fontSize: "13px", color: "#1e3a8a" }}>
                        {t("courses.practiceQuiz")}
                      </b>
                    </div>

                    <p style={{ fontSize: "12px", color: "#1e293b", fontWeight: 600, margin: "0 0 12px" }}>
                      {selectedLesson.quiz.question}
                    </p>

                    <div style={{ display: "grid", gap: "8px" }}>
                      {selectedLesson.quiz.options.map((opt, oIdx) => {
                        const isChosen = quizAnswer === oIdx;
                        const isCorrect = selectedLesson.quiz.correctIndex === oIdx;

                        return (
                          <button
                            key={oIdx}
                            onClick={() => {
                              setQuizAnswer(oIdx);
                              setQuizSubmitted(true);
                            }}
                            style={{
                              textAlign: "left",
                              padding: "10px 14px",
                              borderRadius: "8px",
                              fontSize: "12px",
                              backgroundColor:
                                quizSubmitted && isCorrect
                                  ? "#dcfce7"
                                  : quizSubmitted && isChosen && !isCorrect
                                  ? "#fee2e2"
                                  : isChosen
                                  ? "#dbeafe"
                                  : "#ffffff",
                              border:
                                quizSubmitted && isCorrect
                                  ? "1px solid #86efac"
                                  : quizSubmitted && isChosen && !isCorrect
                                  ? "1px solid #fca5a5"
                                  : "1px solid #cbd5e1",
                              color: "#1e293b"
                            }}
                          >
                            <span>{String.fromCharCode(65 + oIdx)}. {opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div
                        style={{
                          marginTop: "12px",
                          padding: "10px",
                          borderRadius: "8px",
                          backgroundColor: "#ffffff",
                          fontSize: "11px",
                          color: "#475569"
                        }}
                      >
                        <b>Explanation: </b>
                        <span>{selectedLesson.quiz.explanation}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : null}

            {/* Right: Chapter & Lesson Syllabus Navigation */}
            <div style={{ display: "grid", alignContent: "start", gap: "14px" }}>
              <div className="panel" style={{ padding: "18px" }}>
                <h3 style={{ fontSize: "14px", fontWeight: 800, margin: "0 0 14px" }}>
                  {t("courses.chapters")}
                </h3>

                <div style={{ display: "grid", gap: "14px" }}>
                  {selectedCourse.chapters.map((chap) => (
                    <div key={chap.id}>
                      <b style={{ fontSize: "12px", color: "#1e293b", display: "block", marginBottom: "8px" }}>
                        {chap.title}
                      </b>

                      <div style={{ display: "grid", gap: "6px" }}>
                        {chap.lessons.map((les) => {
                          const isActive = selectedLesson?.id === les.id;
                          const isDone = completedLessons.includes(les.id);

                          return (
                            <button
                              key={les.id}
                              onClick={() => handleSelectLesson(les)}
                              style={{
                                width: "100%",
                                textAlign: "left",
                                padding: "8px 10px",
                                borderRadius: "8px",
                                fontSize: "11px",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                backgroundColor: isActive ? "#edf3ff" : "#ffffff",
                                color: isActive ? "#2563eb" : "#475569",
                                border: isActive ? "1px solid #bfdbfe" : "1px solid #f1f5f9",
                                fontWeight: isActive ? 700 : 500
                              }}
                            >
                              <CheckCircle2
                                size={14}
                                color={isDone ? "#10b981" : "#cbd5e1"}
                              />
                              <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {les.title}
                              </span>
                              <small style={{ color: "#94a3b8" }}>{les.duration}</small>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
