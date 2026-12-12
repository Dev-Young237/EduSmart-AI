import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Network,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bot,
  FileText,
  Zap,
  Sparkles,
  ChevronRight,
  X,
  Layers,
  GraduationCap,
  RefreshCw
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useNotification } from "../../context/NotificationContext";
import { masteryApi } from "../../services/api";
import { masteryMapData } from "../../data/masteryMapData";
import { MathRenderer } from "../../components/common/MathRenderer";
import { Modal } from "../../components/common/Modal";

const SUBJECT_ICONS = {
  mathematics: "∑",
  physics:     "⚛",
  biology:     "🧬",
  chemistry:   "⚗",
};

function mergeBackendMastery(localSubjects, apiSubjects) {
  if (!Array.isArray(apiSubjects) || apiSubjects.length === 0) return localSubjects;

  // Build lookup of backend topics by normalized title & subject slug
  const apiBySubjectSlug = {};
  const apiTopicByTitle = {};

  apiSubjects.forEach((subj) => {
    apiBySubjectSlug[subj.slug] = subj;
    subj.chapters?.forEach((chap) => {
      chap.topics?.forEach((top) => {
        if (top.name_en) apiTopicByTitle[top.name_en.toLowerCase()] = top;
        if (top.name_fr) apiTopicByTitle[top.name_fr.toLowerCase()] = top;
      });
    });
  });

  return localSubjects.map((subj) => {
    const slugGuess = subj.subjectId === "subj_math"
      ? "mathematics"
      : subj.subjectId === "subj_phys"
      ? "physics"
      : subj.subjectId === "subj_bio"
      ? "biology"
      : subj.subjectId.replace("subj_", "");
    const apiSubj = apiBySubjectSlug[slugGuess];

    const updatedChapters = subj.chapters.map((chap) => ({
      ...chap,
      topics: chap.topics.map((top) => ({
        ...top,
        concepts: top.concepts.map((con) => {
          const match = apiTopicByTitle[con.title.toLowerCase()];
          if (!match) return con;
          // Only override static score once student has studied or recorded attempts on backend
          const hasAttempts = match.attempts > 0 || match.mastery_score > 0;
          return {
            ...con,
            backendTopicId: match.id,
            score: hasAttempts ? match.mastery_score : con.score,
            state: hasAttempts ? (match.ui_state === "not_started" ? "needs_work" : match.ui_state) : con.state,
          };
        }),
      })),
    }));

    return {
      ...subj,
      overallMastery: apiSubj && apiSubj.overall_mastery > 0 ? apiSubj.overall_mastery : subj.overallMastery,
      chapters: updatedChapters,
    };
  });
}

export function KnowledgeMasteryMap() {
  const navigate = useNavigate();
  const { t, isFrench } = useLanguage();
  const { showToast } = useNotification();

  const [subjects, setSubjects] = useState(masteryMapData);
  const [activeSubjectId, setActiveSubjectId] = useState(masteryMapData[0].subjectId);
  const [filterState, setFilterState] = useState("all"); // 'all' | 'mastered' | 'learning' | 'needs_work'
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  const loadMastery = useCallback(async () => {
    setIsSyncing(true);
    try {
      const res = await masteryApi.list();
      const apiSubjects = res.data?.data?.subjects || [];
      setSubjects(mergeBackendMastery(masteryMapData, apiSubjects));
    } catch {
      // Offline / demo fallback
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    loadMastery();
  }, [loadMastery]);

  const handleUpdateMastery = async (concept, newScore) => {
    const nextState = newScore >= 80 ? "mastered" : newScore >= 50 ? "learning" : "needs_work";

    if (concept.backendTopicId) {
      setUpdatingId(concept.id);
      try {
        await masteryApi.updateTopic(concept.backendTopicId, { score: newScore });
        await loadMastery();
        showToast(isFrench ? "Maîtrise enregistrée !" : "Mastery score saved to your profile!");
      } catch {
        showToast(isFrench ? "Mode hors ligne — mis à jour localement" : "Updated locally", "warning");
      } finally {
        setUpdatingId(null);
      }
    }

    setSubjects((prev) =>
      prev.map((subj) => ({
        ...subj,
        chapters: subj.chapters.map((chap) => ({
          ...chap,
          topics: chap.topics.map((top) => ({
            ...top,
            concepts: top.concepts.map((con) =>
              con.id === concept.id ? { ...con, score: newScore, state: nextState } : con
            ),
          })),
        })),
      }))
    );
    setSelectedConcept((prev) => (prev ? { ...prev, score: newScore, state: nextState } : null));
  };

  const currentSubject = subjects.find((s) => s.subjectId === activeSubjectId) || subjects[0];

  const filteredChapters = useMemo(() => {
    return currentSubject.chapters.map((chap) => {
      const filteredTopics = chap.topics.map((top) => {
        const filteredConcepts = top.concepts.filter((con) => {
          if (filterState !== "all" && con.state !== filterState) return false;
          if (searchQuery) {
            const blob = `${con.title} ${con.desc} ${con.syllabusRef} ${con.pastPaperRef}`.toLowerCase();
            if (!blob.includes(searchQuery.toLowerCase())) return false;
          }
          return true;
        });
        return { ...top, concepts: filteredConcepts };
      }).filter((top) => top.concepts.length > 0);

      return { ...chap, topics: filteredTopics };
    }).filter((chap) => chap.topics.length > 0);
  }, [currentSubject, filterState, searchQuery]);

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">{t("masteryMap.eyebrow")}</div>
          <h1>{t("masteryMap.title")}</h1>
          <p>{t("masteryMap.subtitle")}</p>
        </div>

        <div className="heading-action" style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {/* Legend indicators */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              padding: "6px 14px",
              borderRadius: "20px",
              fontSize: "11px",
              fontWeight: 600
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} />
              <span>{t("masteryMap.mastered")}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#3478f6" }} />
              <span>{t("masteryMap.learning")}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#f59e0b" }} />
              <span>{t("masteryMap.needsWork")}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Subject Selector Tabs */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          overflowX: "auto",
          paddingBottom: "8px",
          marginBottom: "16px"
        }}
      >
        {subjects.map((subj) => {
          const isActive = subj.subjectId === activeSubjectId;
          return (
            <button
              key={subj.subjectId}
              onClick={() => setActiveSubjectId(subj.subjectId)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 16px",
                borderRadius: "12px",
                backgroundColor: isActive ? "#ffffff" : "#f1f5f9",
                border: isActive ? `2px solid ${subj.color}` : "1px solid #e2e8f0",
                color: isActive ? "#1e293b" : "#64748b",
                fontWeight: 700,
                fontSize: "13px",
                boxShadow: isActive ? "0 4px 12px rgba(32, 53, 90, 0.08)" : "none",
                whiteSpace: "nowrap",
                transition: "0.2s"
              }}
            >
              <span
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "8px",
                  backgroundColor: `${subj.color}15`,
                  color: subj.color,
                  display: "grid",
                  placeItems: "center",
                  fontSize: "15px"
                }}
              >
                {subj.icon}
              </span>
              <span>{subj.subjectName}</span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 800,
                  backgroundColor: `${subj.color}20`,
                  color: subj.color,
                  padding: "2px 6px",
                  borderRadius: "6px"
                }}
              >
                {subj.overallMastery}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Toolbar: Search and Mastery State Filter */}
      <div className="filter-bar" style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
        <div className="search-field" style={{ minWidth: "240px", flex: "1 1 240px" }}>
          <Search size={16} />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("masteryMap.searchTopic")}
          />
        </div>

        <select value={filterState} onChange={(e) => setFilterState(e.target.value)}>
          <option value="all">{t("masteryMap.filterAll")}</option>
          <option value="mastered">{t("masteryMap.filterMastered")}</option>
          <option value="learning">{t("masteryMap.filterLearning")}</option>
          <option value="needs_work">{t("masteryMap.filterNeedsWork")}</option>
        </select>
      </div>

      {/* Structured Visual Hierarchy Tree */}
      <div style={{ display: "grid", gap: "24px" }}>
        {filteredChapters.map((chapter) => (
          <div
            key={chapter.id}
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "16px",
              padding: "24px",
              boxShadow: "0 4px 16px rgba(32, 53, 90, 0.03)"
            }}
          >
            {/* Chapter Header */}
            <div style={{ borderBottom: "1px solid #f1f5f9", paddingBottom: "14px", marginBottom: "18px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Layers size={18} color="#3478f6" />
                <h3 style={{ fontFamily: "Manrope", fontSize: "17px", fontWeight: 800, margin: 0, color: "#14244a" }}>
                  {chapter.title}
                </h3>
              </div>
              <p style={{ fontSize: "12px", color: "#64748b", margin: "4px 0 0" }}>
                {chapter.desc}
              </p>
            </div>

            {/* Topics & Concept Nodes */}
            <div style={{ display: "grid", gap: "18px" }}>
              {chapter.topics.map((topic) => (
                <div key={topic.id}>
                  <b style={{ fontSize: "13px", color: "#334155", display: "block", marginBottom: "10px" }}>
                    • {topic.name}
                  </b>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                      gap: "12px"
                    }}
                  >
                    {topic.concepts.map((concept) => {
                      const statePalette = {
                        mastered:    { border: "#86efac", bg: "#f0fdf4", text: "#15803d", dot: "#10b981" },
                        learning:    { border: "#bfdbfe", bg: "#eff6ff", text: "#1d4ed8", dot: "#3478f6" },
                        needs_work:  { border: "#fed7aa", bg: "#fff7ed", text: "#c2410c", dot: "#f59e0b" },
                        not_started: { border: "#e2e8f0", bg: "#f8fafc", text: "#475569", dot: "#94a3b8" },
                      };
                      const stateColors = statePalette[concept.state] || statePalette.learning;

                      return (
                        <div
                          key={concept.id}
                          onClick={() => setSelectedConcept(concept)}
                          style={{
                            backgroundColor: stateColors.bg,
                            border: `1px solid ${stateColors.border}`,
                            borderRadius: "12px",
                            padding: "16px",
                            cursor: "pointer",
                            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between"
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-2px)";
                            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.06)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "none";
                            e.currentTarget.style.boxShadow = "none";
                          }}
                        >
                          <div>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: stateColors.dot }} />
                                <small style={{ fontSize: "10px", fontWeight: 800, color: stateColors.text, textTransform: "uppercase" }}>
                                  {concept.state.replace("_", " ")}
                                </small>
                              </div>
                              <b style={{ fontSize: "13px", fontWeight: 800, color: stateColors.text }}>
                                {concept.score}%
                              </b>
                            </div>

                            <b style={{ fontSize: "13px", color: "#1e293b", display: "block", marginBottom: "6px" }}>
                              {concept.title}
                            </b>

                            <small style={{ fontSize: "10px", color: "#64748b", display: "block", marginBottom: "8px" }}>
                              Ref: {concept.syllabusRef}
                            </small>

                            {concept.formula && (
                              <div
                                style={{
                                  backgroundColor: "#ffffff",
                                  padding: "6px 8px",
                                  borderRadius: "6px",
                                  border: "1px solid #e2e8f0",
                                  marginBottom: "8px",
                                  overflowX: "auto"
                                }}
                              >
                                <MathRenderer content={`$${concept.formula}$`} />
                              </div>
                            )}
                          </div>

                          <div
                            style={{
                              borderTop: `1px solid ${stateColors.border}`,
                              paddingTop: "8px",
                              marginTop: "8px",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              fontSize: "11px",
                              color: stateColors.text,
                              fontWeight: 700
                            }}
                          >
                            <span>Deep dive</span>
                            <ChevronRight size={14} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filteredChapters.length === 0 && (
        <div className="empty-state" style={{ backgroundColor: "#ffffff", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <Network size={36} color="#94a3b8" />
          <b>No concepts match your filter</b>
          <span>Try resetting your search query or status filter.</span>
        </div>
      )}

      {/* Concept Deep-Dive Drawer / Modal */}
      {selectedConcept && (
        <Modal
          isOpen={Boolean(selectedConcept)}
          onClose={() => setSelectedConcept(null)}
          title={selectedConcept.title}
          subtitle={`${t("masteryMap.syllabusRef")}: ${selectedConcept.syllabusRef} · Linked Exam Ref: ${selectedConcept.pastPaperRef}`}
          maxWidth="560px"
        >
          <div style={{ display: "grid", gap: "16px" }}>
            {/* Mastery Score Gauge Pill */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 16px",
                backgroundColor:
                  selectedConcept.state === "mastered"
                    ? "#f0fdf4"
                    : selectedConcept.state === "learning"
                    ? "#eff6ff"
                    : "#fff7ed",
                borderRadius: "10px",
                border: "1px solid #cbd5e1"
              }}
            >
              <div>
                <b style={{ fontSize: "13px", color: "#1e293b" }}>Mastery Index</b>
                <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>
                  Calculated from quiz scores and past question attempts
                </p>
              </div>
              <div style={{ fontSize: "24px", fontWeight: 800, color: "#1e40af" }}>
                {selectedConcept.score}%
              </div>
            </div>

            {/* Formula / Representation */}
            {selectedConcept.formula && (
              <div
                style={{
                  backgroundColor: "#f8fafc",
                  borderRadius: "10px",
                  padding: "16px",
                  border: "1px solid #e2e8f0",
                  textAlign: "center"
                }}
              >
                <small style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "6px" }}>
                  KEY MATHEMATICAL THEOREM / FORMULA
                </small>
                <MathRenderer content={`$$${selectedConcept.formula}$$`} />
              </div>
            )}

            <p style={{ fontSize: "13px", color: "#475569", lineHeight: 1.6, margin: 0 }}>
              {selectedConcept.desc}
            </p>

            {/* Self-Assessment Mastery Update */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button
                type="button"
                disabled={updatingId === selectedConcept.id}
                onClick={() => handleUpdateMastery(selectedConcept, 40)}
                style={{
                  flex: 1, padding: "8px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: 700,
                  border: "1px solid #fed7aa", background: "#fff7ed", color: "#c2410c", cursor: "pointer"
                }}
              >
                Needs Review (40%)
              </button>
              <button
                type="button"
                disabled={updatingId === selectedConcept.id}
                onClick={() => handleUpdateMastery(selectedConcept, 68)}
                style={{
                  flex: 1, padding: "8px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: 700,
                  border: "1px solid #bfdbfe", background: "#eff6ff", color: "#1d4ed8", cursor: "pointer"
                }}
              >
                Practicing (68%)
              </button>
              <button
                type="button"
                disabled={updatingId === selectedConcept.id}
                onClick={() => handleUpdateMastery(selectedConcept, 90)}
                style={{
                  flex: 1, padding: "8px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: 700,
                  border: "1px solid #86efac", background: "#f0fdf4", color: "#15803d", cursor: "pointer"
                }}
              >
                Mastered (90%)
              </button>
            </div>

            {/* Recommended Learning Actions */}
            <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "14px" }}>
              <b style={{ fontSize: "12px", color: "#1e293b", display: "block", marginBottom: "10px" }}>
                {t("masteryMap.recommendedActions")}
              </b>

              <div style={{ display: "grid", gap: "8px" }}>
                <button
                  className="btn-outline"
                  onClick={() => {
                    setSelectedConcept(null);
                    navigate("/courses");
                  }}
                  style={{ justifyContent: "space-between", width: "100%", padding: "10px 14px" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <BookOpen size={15} color="#3478f6" />
                    <span>{t("masteryMap.actionLesson")}</span>
                  </span>
                  <ArrowRight size={14} />
                </button>

                <button
                  className="btn-outline"
                  onClick={() => {
                    setSelectedConcept(null);
                    navigate("/exam-simulator");
                  }}
                  style={{ justifyContent: "space-between", width: "100%", padding: "10px 14px" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Zap size={15} color="#10b981" />
                    <span>{t("masteryMap.actionPractice")}</span>
                  </span>
                  <ArrowRight size={14} />
                </button>

                <button
                  className="btn-outline"
                  onClick={() => {
                    setSelectedConcept(null);
                    navigate("/ai-tutor");
                  }}
                  style={{ justifyContent: "space-between", width: "100%", padding: "10px 14px" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Bot size={15} color="#7c6cdb" />
                    <span>{t("masteryMap.actionAskTutor")}</span>
                  </span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
