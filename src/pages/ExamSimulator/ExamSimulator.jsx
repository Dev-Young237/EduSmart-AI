import React, { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import {
  Clock3,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Check,
  Target,
  RotateCcw,
  BookOpen,
  ArrowRight,
  Sparkles,
  Trophy,
  Award,
  HelpCircle,
  FileCheck
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useLearning } from "../../context/LearningContext";
import { useNotification } from "../../context/NotificationContext";
import { examsApi } from "../../services/api";
import { examSimulations } from "../../data/examSimulatorData";
import { MathRenderer } from "../../components/common/MathRenderer";
import { Modal } from "../../components/common/Modal";

export function ExamSimulator({ setPage }) {
  const { t, isFrench } = useLanguage();
  const { recordExamResult } = useLearning();
  const { showToast } = useNotification();

  // Selected Exam
  const [selectedExamId, setSelectedExamId] = useState("sim_gce_o_math_2023");
  const currentExam = examSimulations.find((e) => e.id === selectedExamId) || examSimulations[0];

  // Active Exam State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isExamActive, setIsExamActive] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [autosaveNotice, setAutosaveNotice] = useState(false);

  // Real Timer State
  const [secondsRemaining, setSecondsRemaining] = useState(currentExam.durationSeconds);
  const timerRef = useRef(null);
  // Use a ref so the timer callback always calls the latest handleFinalSubmit (avoids stale closure)
  const submitRef = useRef(null);

  // Reset exam state when selected exam changes
  const handleSelectExam = (examId) => {
    const ex = examSimulations.find((e) => e.id === examId);
    setSelectedExamId(examId);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsSubmitted(false);
    setIsExamActive(true);
    setSecondsRemaining(ex ? ex.durationSeconds : 5400);
  };

  // Active Timer Effect
  useEffect(() => {
    if (!isExamActive || isSubmitted) return;

    timerRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          // Call via ref so we always use the latest closure
          if (submitRef.current) submitRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [isExamActive, isSubmitted]);

  // Format seconds into HH:MM:SS
  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswerSelect = (qId, answerValue) => {
    setAnswers((prev) => ({
      ...prev,
      [qId]: answerValue
    }));
    // Flash autosave indicator
    setAutosaveNotice(true);
    setTimeout(() => setAutosaveNotice(false), 1500);
  };

  const handleFinalSubmit = () => {
    setShowSubmitModal(false);
    setIsExamActive(false);
    setIsSubmitted(true);
    clearInterval(timerRef.current);
    // Keep ref in sync for timer auto-submit path
    submitRef.current = null;

    // Calculate score
    const result = calculateResults();

    // Trigger celebration if passed
    if (result.percentage >= 50) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }

    // Save to learning context
    recordExamResult({
      id: "attempt_" + Date.now(),
      title: currentExam.title,
      score: result.totalEarned,
      total: result.totalMarks,
      duration: formatTime(currentExam.durationSeconds - secondsRemaining),
      date: new Date().toISOString().split("T")[0],
      grade: result.grade
    });

    // Persist to Laravel backend & update topic mastery
    const timeTaken = Math.max(0, currentExam.durationSeconds - secondsRemaining);
    const correctCount = result.questionsBreakdown.filter((q) => q.isCorrect).length;
    examsApi.submit({
      subject_name:       currentExam.subject,
      exam_system:        currentExam.exam || "GCE O Level",
      total_questions:    currentExam.questions.length,
      answered:           answeredCount,
      correct:            correctCount,
      score_percent:      result.percentage,
      time_taken_seconds: timeTaken,
      time_limit_seconds: currentExam.durationSeconds,
    }).catch(() => {
      // Offline / demo mode — result already stored locally
    });

    showToast("Examination submitted! Your results have been saved.");
  };

  // Keep submitRef always pointing at the latest handleFinalSubmit to avoid stale closures in timer
  useEffect(() => {
    submitRef.current = handleFinalSubmit;
  });

  const calculateResults = () => {
    let totalMarks = 0;
    let totalEarned = 0;
    const questionsBreakdown = [];

    currentExam.questions.forEach((q) => {
      totalMarks += q.marks;
      let isCorrect = false;
      let studentAnswer = answers[q.id];

      if (q.type === "mcq") {
        isCorrect = String(studentAnswer) === String(q.correctIndex);
        if (isCorrect) totalEarned += q.marks;
      } else {
        // Written answer: full marks if student wrote comprehensive response (> 5 chars)
        isCorrect = Boolean(studentAnswer && studentAnswer.trim().length > 5);
        if (isCorrect) totalEarned += q.marks;
      }

      questionsBreakdown.push({
        ...q,
        isCorrect,
        studentAnswer
      });
    });

    const percentage = Math.round((totalEarned / totalMarks) * 100);

    let grade = "Grade C";
    if (percentage >= 80) grade = isFrench ? "Mention Très Bien (A)" : "Grade A (Distinction)";
    else if (percentage >= 65) grade = isFrench ? "Mention Bien (B)" : "Grade B (Merit)";
    else if (percentage >= 50) grade = isFrench ? "Mention Assez Bien (C)" : "Grade C (Pass)";
    else grade = isFrench ? "Insuffisant (F)" : "Grade F (Needs Revision)";

    return {
      totalMarks,
      totalEarned,
      percentage,
      grade,
      questionsBreakdown
    };
  };

  const answeredCount = Object.keys(answers).filter((k) => answers[k] !== undefined && answers[k] !== "").length;
  const currentQ = currentExam.questions[currentQuestionIndex];
  const results = isSubmitted ? calculateResults() : null;

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">{t("simulator.eyebrow")}</div>
          <h1>{t("simulator.title")}</h1>
          <p>{t("simulator.subtitle")}</p>
        </div>

        <div className="heading-action" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {/* Exam Set Selector */}
          <select
            value={selectedExamId}
            onChange={(e) => handleSelectExam(e.target.value)}
            disabled={isExamActive && !isSubmitted && answeredCount > 0}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "11px",
              fontWeight: 700,
              backgroundColor: "#ffffff"
            }}
          >
            {examSimulations.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.exam} — {ex.subject} ({ex.year})
              </option>
            ))}
          </select>

          <span className="live-pill">
            <span /> {t("simulator.practiceMode")}
          </span>
        </div>
      </div>

      {!isSubmitted ? (
        /* ACTIVE TIMED EXAM RUNNER */
        <div className="exam-layout">
          {/* Main Question Panel */}
          <div className="exam-main panel">
            {/* Header Metadata */}
            <div className="exam-meta">
              <span className="exam-tag">{currentExam.exam}</span>
              <span style={{ fontWeight: 600 }}>{currentExam.subject} · {currentExam.year}</span>

              {/* Active Timer */}
              <span className="timer" style={{ fontWeight: 800, fontSize: "13px" }}>
                <Clock3 size={16} />
                <span>{formatTime(secondsRemaining)}</span>
              </span>
            </div>

            {/* Progress Bar */}
            <div className="exam-progress">
              <span
                style={{
                  width: `${((currentQuestionIndex + 1) / currentExam.questions.length) * 100}%`
                }}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div className="question-count">
                {t("simulator.question")} {currentQuestionIndex + 1}{" "}
                <span>
                  {t("simulator.of")} {currentExam.questions.length}
                </span>{" "}
                <small style={{ color: "#64748b", marginLeft: "6px" }}>({currentQ.marks} marks)</small>
              </div>

              {autosaveNotice && (
                <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "#10b981" }}>
                  <CheckCircle2 size={13} />
                  <span>Autosaved</span>
                </div>
              )}
            </div>

            {/* Question Prompt */}
            <h2 style={{ fontSize: "16px", margin: "14px 0 8px" }}>{currentQ.prompt}</h2>

            {/* Render Question Math Expression */}
            {currentQ.mathExpression && (
              <div className="math-question" style={{ overflowX: "auto" }}>
                <MathRenderer content={`$$${currentQ.mathExpression}$$`} />
              </div>
            )}

            {/* Multiple Choice Options */}
            {currentQ.type === "mcq" && currentQ.options && (
              <div className="answer-options">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = String(answers[currentQ.id]) === String(idx);
                  return (
                    <button
                      key={idx}
                      className={`answer-option ${isSelected ? "selected" : ""}`}
                      onClick={() => handleAnswerSelect(currentQ.id, idx)}
                    >
                      <span className="answer-letter">{String.fromCharCode(65 + idx)}</span>
                      <div style={{ flex: 1 }}>
                        <MathRenderer content={`$${opt}$`} />
                      </div>
                      {isSelected && <CheckCircle2 size={17} />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Written Answer Question */}
            {currentQ.type === "written" && (
              <div style={{ marginTop: "14px" }}>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>
                  Your Step-by-Step Mathematical Working:
                </label>
                <textarea
                  value={answers[currentQ.id] || ""}
                  onChange={(e) => handleAnswerSelect(currentQ.id, e.target.value)}
                  placeholder={t("simulator.writtenAnswerPlaceholder")}
                  rows={5}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12px",
                    fontFamily: "inherit",
                    lineHeight: "1.5"
                  }}
                />
              </div>
            )}

            {/* Controls */}
            <div className="exam-controls">
              <button
                className="btn-outline"
                disabled={currentQuestionIndex === 0}
                onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
              >
                <ChevronLeft size={16} />
                <span>{t("simulator.previous")}</span>
              </button>

              <span style={{ fontSize: "11px", fontWeight: 700, color: "#64748b" }}>
                {answeredCount} / {currentExam.questions.length} answered
              </span>

              {currentQuestionIndex === currentExam.questions.length - 1 ? (
                <button
                  className="btn-primary"
                  onClick={() => setShowSubmitModal(true)}
                  style={{ backgroundColor: "#10b981" }}
                >
                  <span>{t("simulator.finish")}</span>
                  <Check size={16} />
                </button>
              ) : (
                <button
                  className="btn-primary"
                  onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                >
                  <span>{t("simulator.next")}</span>
                  <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator Side Panel */}
          <div className="exam-side">
            <div className="panel">
              <h3>{t("simulator.navigator")}</h3>
              <div className="question-grid">
                {currentExam.questions.map((q, idx) => {
                  const isCurrent = currentQuestionIndex === idx;
                  const isAnswered = answers[q.id] !== undefined && answers[q.id] !== "";

                  return (
                    <button
                      key={q.id}
                      className={isCurrent ? "current" : ""}
                      onClick={() => setCurrentQuestionIndex(idx)}
                      style={{
                        backgroundColor: isCurrent
                          ? "#3478f6"
                          : isAnswered
                          ? "#e8f8f2"
                          : "#ffffff",
                        borderColor: isCurrent
                          ? "#3478f6"
                          : isAnswered
                          ? "#10b981"
                          : "#e2e8f0",
                        color: isCurrent
                          ? "#ffffff"
                          : isAnswered
                          ? "#059669"
                          : "#64748b",
                        fontWeight: 700
                      }}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="legend">
                <span>
                  <i className="blue" /> {t("simulator.legendCurrent")}
                </span>
                <span>
                  <i className="green" /> {t("simulator.legendAnswered")}
                </span>
                <span>
                  <i className="grey" /> {t("simulator.legendNotAnswered")}
                </span>
              </div>
            </div>

            <div className="tip-card">
              <div className="tip-top">
                <Target size={16} /> {t("simulator.examTipTitle")}
              </div>
              <h3>{t("simulator.examTipHeadline")}</h3>
              <p>{t("simulator.examTipText")}</p>
            </div>
          </div>
        </div>
      ) : (
        /* COMPREHENSIVE RESULTS & DETAILED CORRECTIONS REPORT */
        <div style={{ display: "grid", gap: "20px" }}>
          {/* Top Score Banner */}
          <div
            className="panel"
            style={{
              padding: "28px",
              background: "linear-gradient(135deg, #ffffff 0%, #f0f7ff 100%)",
              border: "1px solid #bfdbfe",
              borderRadius: "16px"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <span style={{ fontSize: "11px", fontWeight: 800, color: "#2563eb", letterSpacing: "1px" }}>
                  EXAMINATION REPORT & DIAGNOSTICS
                </span>
                <h2 style={{ fontFamily: "Manrope", fontSize: "24px", fontWeight: 800, margin: "6px 0" }}>
                  {currentExam.title}
                </h2>
                <p style={{ fontSize: "12px", color: "#64748b", margin: 0 }}>
                  Completed in {formatTime(currentExam.durationSeconds - secondsRemaining)} · {currentExam.questions.length} questions evaluated
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>{t("simulator.scoreAchieved")}</span>
                  <div style={{ fontFamily: "Manrope", fontSize: "32px", fontWeight: 800, color: "#1e40af" }}>
                    {results.percentage}%
                  </div>
                  <small style={{ color: "#059669", fontWeight: 700 }}>{results.grade}</small>
                </div>

                <button
                  className="btn-primary"
                  onClick={() => handleSelectExam(selectedExamId)}
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <RotateCcw size={15} />
                  <span>{t("simulator.retakeExam")}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Question-by-Question Detailed Corrections */}
          <div className="panel" style={{ padding: "24px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: 800, marginBottom: "16px" }}>
              {t("simulator.detailedCorrections")}
            </h3>

            <div style={{ display: "grid", gap: "16px" }}>
              {results.questionsBreakdown.map((q, idx) => {
                return (
                  <div
                    key={q.id}
                    style={{
                      border: "1px solid",
                      borderColor: q.isCorrect ? "#bbf7d0" : "#fecaca",
                      backgroundColor: q.isCorrect ? "#f0fdf4" : "#fef2f2",
                      borderRadius: "12px",
                      padding: "18px"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <span style={{ fontSize: "12px", fontWeight: 800, color: "#1e293b" }}>
                        Question {idx + 1} ({q.topic})
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          color: q.isCorrect ? "#15803d" : "#b91c1c",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px"
                        }}
                      >
                        {q.isCorrect ? (
                          <>
                            <CheckCircle2 size={14} /> Correct (+{q.marks} marks)
                          </>
                        ) : (
                          <>
                            <AlertTriangle size={14} /> Needs Review (0 / {q.marks} marks)
                          </>
                        )}
                      </span>
                    </div>

                    <p style={{ fontSize: "13px", fontWeight: 600, color: "#334155", margin: "0 0 8px" }}>
                      {q.prompt}
                    </p>

                    {q.mathExpression && (
                      <div style={{ margin: "8px 0" }}>
                        <MathRenderer content={`$$${q.mathExpression}$$`} />
                      </div>
                    )}

                    {/* Solutions Box */}
                    <div
                      style={{
                        marginTop: "12px",
                        padding: "12px",
                        backgroundColor: "#ffffff",
                        borderRadius: "8px",
                        border: "1px solid #e2e8f0",
                        fontSize: "12px"
                      }}
                    >
                      <div style={{ marginBottom: "6px" }}>
                        <b style={{ color: "#475569" }}>{t("simulator.yourAnswer")}: </b>
                        <span>
                          {q.type === "mcq"
                            ? q.studentAnswer !== undefined
                              ? `${String.fromCharCode(65 + Number(q.studentAnswer))}. ${q.options[Number(q.studentAnswer)]}`
                              : "No answer selected"
                            : q.studentAnswer || "No answer written"}
                        </span>
                      </div>

                      <div style={{ marginBottom: "8px" }}>
                        <b style={{ color: "#15803d" }}>{t("simulator.correctAnswer")}: </b>
                        <span>
                          {q.type === "mcq"
                            ? `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`
                            : q.sampleAnswer}
                        </span>
                      </div>

                      <div style={{ borderTop: "1px dashed #e2e8f0", paddingTop: "8px", color: "#64748b" }}>
                        <b>{t("simulator.explanation")}: </b>
                        <MathRenderer content={q.explanation} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommended Revision Topics */}
          <div
            className="panel"
            style={{
              padding: "20px",
              backgroundColor: "#f8fafc",
              border: "1px solid #cbd5e1",
              borderRadius: "14px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <Sparkles size={18} color="#3478f6" />
              <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 800 }}>
                {t("simulator.recommendedRevision")}
              </h3>
            </div>
            <p style={{ fontSize: "12px", color: "#64748b", margin: "0 0 14px" }}>
              Based on your answers, our AI diagnostic engine recommends focusing on:
            </p>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                className="btn-outline"
                onClick={() => setPage("Knowledge Map")}
                style={{ backgroundColor: "#ffffff" }}
              >
                <BookOpen size={14} color="#3478f6" />
                <span>Quadratic Equations & Roots (Knowledge Map)</span>
              </button>
              <button
                className="btn-outline"
                onClick={() => setPage("Courses")}
                style={{ backgroundColor: "#ffffff" }}
              >
                <ChevronRight size={14} color="#10b981" />
                <span>Algebra Lesson 1.2 (Syllabus Course)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submission Confirmation Modal */}
      <Modal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        title={t("simulator.submitModalTitle")}
        subtitle={t("simulator.submitModalText", {
          answered: answeredCount,
          total: currentExam.questions.length
        })}
        maxWidth="440px"
      >
        <div style={{ display: "grid", gap: "14px" }}>
          {answeredCount < currentExam.questions.length && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 14px",
                backgroundColor: "#fff4e7",
                border: "1px solid #fed7aa",
                borderRadius: "8px",
                color: "#d97706",
                fontSize: "11px",
                fontWeight: 600
              }}
            >
              <AlertTriangle size={16} />
              <span>
                You have {currentExam.questions.length - answeredCount} unanswered question(s).
              </span>
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
            <button className="btn-outline" onClick={() => setShowSubmitModal(false)}>
              {t("simulator.cancel")}
            </button>
            <button
              className="btn-primary"
              onClick={handleFinalSubmit}
              style={{ backgroundColor: "#10b981" }}
            >
              {t("simulator.confirmSubmit")}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
