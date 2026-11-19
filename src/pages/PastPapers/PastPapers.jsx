import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  FileText,
  Search,
  Filter,
  Download,
  Eye,
  Bookmark,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Loader2,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useLearning } from "../../context/LearningContext";
import { useNotification } from "../../context/NotificationContext";
import { pastPapersData } from "../../data/pastPapersData";
import { papersApi } from "../../services/api";
import { Modal } from "../../components/common/Modal";

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Normalize a paper from the API so it has the same shape as local demo data.
 * When the backend is live the response fields will differ from the local mock.
 */
function normalizePaper(p) {
  return {
    id:              p.id,
    exam:            p.exam_type   || p.exam,
    subject:         p.subject     || "",
    year:            String(p.year || ""),
    code:            p.curriculum_code || p.code || "",
    description:     p.description || "",
    system:          p.education_system || p.system || "Anglophone",
    fileSize:        p.file_size   || "—",
    pages:           p.pages       || "—",
    paperNumber:     p.paper_number || p.paper || "",
    hasMarkingGuide: Boolean(p.has_marking_scheme || p.hasMarkingGuide),
    tag:             p.tag         || p.exam,
    flag:            p.flag        || "🇨🇲",
    // For the simulated preview text when no real PDF viewer exists yet
    samplePreviewText: p.preview_text || `[Preview not available — download the full PDF to view this paper.]`,
  };
}

export function PastPapers() {
  const { t, isFrench } = useLanguage();
  const { savedPapers, toggleSavePaper } = useLearning();
  const { showToast } = useNotification();

  // ── Filter state ──────────────────────────────────────────────────────
  const [searchQuery,   setSearchQuery]   = useState("");
  const [systemFilter,  setSystemFilter]  = useState("All");
  const [examFilter,    setExamFilter]    = useState("All");
  const [subjectFilter, setSubjectFilter] = useState("All subjects");
  const [yearFilter,    setYearFilter]    = useState("All years");
  const [activeTab,     setActiveTab]     = useState("all"); // 'all' | 'saved'

  // ── API state ─────────────────────────────────────────────────────────
  const [papers,     setPapers]     = useState([]);
  const [isLoading,  setIsLoading]  = useState(true);
  const [apiError,   setApiError]   = useState(null);
  const [usingDemo,  setUsingDemo]  = useState(false);
  const [downloading, setDownloading] = useState(null); // paper id being downloaded

  // ── Preview modal ─────────────────────────────────────────────────────
  const [previewPaper, setPreviewPaper] = useState(null);

  // ── Fetch papers from backend (or fall back to demo data) ─────────────
  const fetchPapers = useCallback(async () => {
    setIsLoading(true);
    setApiError(null);
    try {
      const filters = {};
      if (systemFilter  !== "All")          filters.system  = systemFilter;
      if (examFilter    !== "All")          filters.exam    = examFilter;
      if (subjectFilter !== "All subjects") filters.subject = subjectFilter;
      if (yearFilter    !== "All years")    filters.year    = yearFilter;
      if (searchQuery)                       filters.search  = searchQuery;

      const res = await papersApi.list(filters);
      const fetched = (res.data?.data || res.data || []).map(normalizePaper);
      setPapers(fetched);
      setUsingDemo(false);
    } catch (err) {
      // Backend not yet deployed — fall back to local demo data gracefully
      console.info("[PastPapers] Backend not reachable — using demo data.", err?.message);
      setPapers(pastPapersData);
      setUsingDemo(true);
    } finally {
      setIsLoading(false);
    }
  }, [systemFilter, examFilter, subjectFilter, yearFilter, searchQuery]);

  // Initial load — fetch without query params to avoid server-side filtering
  // when no filters are active (client-side filtering handles the demo data).
  useEffect(() => {
    // If we're in demo mode, don't refetch on every filter change.
    // When backend is live, server handles filters; demo uses useMemo below.
    fetchPapers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // only on mount — filter changes below handle client/server routing

  // When filters change and we're NOT in demo mode, hit the server.
  useEffect(() => {
    if (!usingDemo) {
      fetchPapers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [systemFilter, examFilter, subjectFilter, yearFilter, searchQuery, usingDemo]);

  // ── Client-side filter (used only in demo mode) ───────────────────────
  const filteredPapers = useMemo(() => {
    if (!usingDemo) return papers; // server already filtered

    return papers.filter((p) => {
      if (activeTab === "saved" && !savedPapers.includes(p.id)) return false;
      if (systemFilter  !== "All"          && p.system  !== systemFilter)  return false;
      if (examFilter    !== "All"          && p.exam    !== examFilter)    return false;
      if (subjectFilter !== "All subjects" && p.subject !== subjectFilter) return false;
      if (yearFilter    !== "All years"    && p.year    !== yearFilter)    return false;
      if (searchQuery) {
        const blob = `${p.subject} ${p.exam} ${p.year} ${p.code} ${p.description}`.toLowerCase();
        if (!blob.includes(searchQuery.toLowerCase())) return false;
      }
      return true;
    });
  }, [papers, usingDemo, activeTab, savedPapers, systemFilter, examFilter, subjectFilter, yearFilter, searchQuery]);

  // ── Visible papers (tab filter applies in both modes) ─────────────────
  const visiblePapers = useMemo(() => {
    if (activeTab === "saved") {
      return filteredPapers.filter(p => savedPapers.includes(p.id));
    }
    return filteredPapers;
  }, [filteredPapers, activeTab, savedPapers]);

  // ── Download handler ──────────────────────────────────────────────────
  const handleDownload = async (paper) => {
    if (usingDemo) {
      showToast(
        isFrench
          ? `Téléchargement simulé — le backend n'est pas encore connecté.`
          : `Simulated download — backend not yet connected.`,
        "warning"
      );
      return;
    }

    setDownloading(paper.id);
    try {
      const res = await papersApi.download(paper.id);
      const url = res.data?.url;
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
        showToast(isFrench ? "Téléchargement démarré !" : "Download started!");
      } else {
        showToast(isFrench ? "URL de téléchargement non disponible." : "Download URL not available.", "warning");
      }
    } catch (err) {
      showToast(err?.message || (isFrench ? "Échec du téléchargement." : "Download failed."), "warning");
    } finally {
      setDownloading(null);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSystemFilter("All");
    setExamFilter("All");
    setSubjectFilter("All subjects");
    setYearFilter("All years");
  };

  // ── Render ────────────────────────────────────────────────────────────
  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <div className="eyebrow">{t("papers.eyebrow")}</div>
          <h1>{t("papers.title")}</h1>
          <p>{t("papers.subtitle")}</p>
        </div>

        <div className="heading-action" style={{ display: "flex", gap: "10px" }}>
          {/* Tabs: All Papers vs Saved Papers */}
          <div style={{ display: "flex", backgroundColor: "#e2e8f0", padding: "3px", borderRadius: "8px" }}>
            <button
              onClick={() => setActiveTab("all")}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "11px",
                fontWeight: 700,
                backgroundColor: activeTab === "all" ? "#ffffff" : "transparent",
                color: activeTab === "all" ? "#1e293b" : "#64748b",
                boxShadow: activeTab === "all" ? "0 1px 3px rgba(0,0,0,0.1)" : "none"
              }}
            >
              {t("papers.allPapers")} ({papers.length})
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                fontSize: "11px",
                fontWeight: 700,
                backgroundColor: activeTab === "saved" ? "#ffffff" : "transparent",
                color: activeTab === "saved" ? "#1e293b" : "#64748b",
                boxShadow: activeTab === "saved" ? "0 1px 3px rgba(0,0,0,0.1)" : "none"
              }}
            >
              {t("papers.savedPapers")} ({savedPapers.length})
            </button>
          </div>
        </div>
      </div>

      {/* Demo / API status banner */}
      {usingDemo && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 14px",
            backgroundColor: "#fffbeb",
            border: "1px solid #fde68a",
            borderRadius: "8px",
            marginBottom: "14px",
            fontSize: "11px",
            color: "#92400e",
            fontWeight: 600,
          }}
        >
          <AlertCircle size={14} />
          <span>
            {isFrench
              ? "⚠ Données de démonstration — les vrais documents se chargeront après le déploiement du backend."
              : "⚠ Demo data — real papers will load after backend deployment."}
          </span>
          <button
            onClick={fetchPapers}
            style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "#d97706", display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", fontWeight: 700 }}
          >
            <RefreshCw size={12} />
            {isFrench ? "Réessayer" : "Retry"}
          </button>
        </div>
      )}

      {/* API error (shown only when not in demo mode) */}
      {apiError && !usingDemo && (
        <div style={{ padding: "12px", backgroundColor: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", marginBottom: "14px", color: "#dc2626", fontSize: "12px" }}>
          {apiError}
        </div>
      )}

      {/* Advanced Filter Toolbar */}
      <div className="filter-bar" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {/* Search */}
        <div className="search-field" style={{ minWidth: "220px", flex: "1 1 220px" }}>
          <Search size={16} />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("papers.searchPlaceholder")}
          />
        </div>

        {/* Sub-System filter */}
        <select value={systemFilter} onChange={(e) => setSystemFilter(e.target.value)}>
          <option value="All">{t("papers.allSystems")}</option>
          <option value="Anglophone">Anglophone (GCE)</option>
          <option value="Francophone">Francophone (BEPC/Bacc)</option>
        </select>

        {/* Specific Exam filter */}
        <select value={examFilter} onChange={(e) => setExamFilter(e.target.value)}>
          <option value="All">All Examinations</option>
          <option value="GCE O Level">GCE O Level</option>
          <option value="GCE A Level">GCE A Level</option>
          <option value="BEPC">BEPC</option>
          <option value="Probatoire">Probatoire</option>
          <option value="Baccalauréat">Baccalauréat</option>
        </select>

        {/* Subject filter */}
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
          <option value="All subjects">{t("papers.allSubjects")}</option>
          <option value="Mathematics">Mathematics / Mathématiques</option>
          <option value="Biology">Biology / SVTEEHB</option>
          <option value="Physics">Physics / Physique</option>
          <option value="Chemistry">Chemistry / Chimie</option>
          <option value="Philosophie">Philosophie</option>
        </select>

        {/* Year filter */}
        <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)}>
          <option value="All years">{t("papers.allYears")}</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2022">2022</option>
          <option value="2021">2021</option>
        </select>

        <button className="btn-outline" onClick={handleResetFilters} title="Reset all active filters">
          <Filter size={15} />
          <span>{t("papers.resetFilters")}</span>
        </button>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "48px", gap: "12px", color: "#64748b" }}>
          <Loader2 size={22} style={{ animation: "spin 1s linear infinite" }} />
          <span style={{ fontSize: "14px" }}>{isFrench ? "Chargement des épreuves…" : "Loading past papers…"}</span>
        </div>
      )}

      {/* Papers Grid */}
      {!isLoading && (
        <div className="paper-grid" style={{ marginTop: "16px" }}>
          {visiblePapers.map((paper) => {
            const isSaved = savedPapers.includes(paper.id);
            const isDownloadingThis = downloading === paper.id;
            return (
              <div className="paper-card" key={paper.id} style={{ display: "flex", flexDirection: "column" }}>
                <div className="paper-card-top">
                  <span className="paper-icon">
                    <FileText size={20} />
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span className="year-pill">{paper.year}</span>
                    <button
                      onClick={() => {
                        toggleSavePaper(paper.id);
                        showToast(isSaved ? "Removed from saved papers" : "Paper saved to bookmarks!");
                      }}
                      style={{
                        border: "none",
                        background: isSaved ? "#edf3ff" : "#f1f5f9",
                        color: isSaved ? "#3478f6" : "#94a3b8",
                        borderRadius: "6px",
                        padding: "5px",
                        display: "grid",
                        placeItems: "center"
                      }}
                      title={isSaved ? "Unsave paper" : "Save paper"}
                    >
                      <Bookmark size={14} fill={isSaved ? "#3478f6" : "none"} />
                    </button>
                  </div>
                </div>

                <div className="paper-flag" style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "12px" }}>
                  <span>{paper.flag}</span>
                  <span style={{ fontWeight: 700, color: "#475569" }}>{paper.tag}</span>
                  <span style={{ color: "#94a3b8" }}>· {paper.code}</span>
                </div>

                <h3 style={{ fontSize: "15px", margin: "8px 0 4px" }}>
                  {paper.exam} — {paper.subject}
                </h3>

                <p style={{ fontSize: "11px", color: "#64748b", margin: "0 0 12px", flex: 1, lineHeight: 1.5 }}>
                  {paper.description}
                </p>

                {paper.hasMarkingGuide && (
                  <div
                    style={{
                      marginBottom: "12px",
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      fontSize: "10px",
                      color: "#059669",
                      backgroundColor: "#e8f8f2",
                      padding: "4px 8px",
                      borderRadius: "6px"
                    }}
                  >
                    <CheckCircle2 size={12} />
                    <span>{t("papers.markingGuide")}</span>
                  </div>
                )}

                <div className="paper-footer">
                  <button
                    onClick={() => setPreviewPaper(paper)}
                    style={{
                      backgroundColor: "#f1f5f9",
                      color: "#334155",
                      border: "none",
                      borderRadius: "6px",
                      padding: "6px 10px",
                      fontSize: "10px",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      gap: "4px"
                    }}
                  >
                    <Eye size={13} />
                    <span>{t("papers.previewPaper")}</span>
                  </button>

                  <button
                    onClick={() => handleDownload(paper)}
                    disabled={isDownloadingThis}
                    style={{ display: "flex", alignItems: "center", gap: "5px" }}
                  >
                    {isDownloadingThis
                      ? <Loader2 size={13} style={{ animation: "spin 1s linear infinite" }} />
                      : <Download size={13} />
                    }
                    <span>{t("papers.downloadPaper")}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!isLoading && visiblePapers.length === 0 && (
        <div className="empty-state" style={{ backgroundColor: "#ffffff", borderRadius: "12px", border: "1px solid #e2e8f0" }}>
          <Search size={32} color="#94a3b8" />
          <b>{t("papers.noPapers")}</b>
          <span>{isFrench ? "Essayez de modifier vos filtres ou vos termes de recherche." : "Try clearing search or adjusting system filters."}</span>
          <button className="btn-primary" onClick={handleResetFilters} style={{ marginTop: "12px" }}>
            {t("papers.resetFilters")}
          </button>
        </div>
      )}

      {/* Document Preview Modal */}
      {previewPaper && (
        <Modal
          isOpen={Boolean(previewPaper)}
          onClose={() => setPreviewPaper(null)}
          title={`${previewPaper.exam} ${previewPaper.subject} (${previewPaper.year})`}
          subtitle={`${previewPaper.paperNumber} · Official Curriculum Code: ${previewPaper.code}`}
          maxWidth="680px"
        >
          <div style={{ display: "grid", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px 14px",
                backgroundColor: "#f8fafc",
                borderRadius: "8px",
                fontSize: "11px",
                color: "#475569",
                border: "1px solid #e2e8f0"
              }}
            >
              <span>Pages: {previewPaper.pages}</span>
              <span>Size: {previewPaper.fileSize}</span>
              {previewPaper.hasMarkingGuide && (
                <span style={{ color: "#059669", fontWeight: 700 }}>✓ Marking Guide Included</span>
              )}
            </div>

            {/* Secure Document Viewer — simulated until real PDF viewer is integrated */}
            <div
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #cbd5e1",
                borderRadius: "10px",
                padding: "20px",
                maxHeight: "360px",
                overflowY: "auto",
                fontFamily: "monospace",
                fontSize: "12px",
                lineHeight: "1.6",
                color: "#1e293b",
                whiteSpace: "pre-wrap",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.04)"
              }}
            >
              {previewPaper.samplePreviewText}
            </div>

            {usingDemo && (
              <p style={{ fontSize: "10px", color: "#94a3b8", textAlign: "center", margin: 0 }}>
                {isFrench
                  ? "Aperçu de démonstration — le téléchargement PDF réel sera disponible après le déploiement du backend."
                  : "Demo preview — real PDF download will be available after backend deployment."}
              </p>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
              <small style={{ color: "#94a3b8", fontSize: "10px" }}>
                EduSmart Secure Document Previewer
              </small>
              <div style={{ display: "flex", gap: "8px" }}>
                <button className="btn-outline" onClick={() => setPreviewPaper(null)}>
                  Close
                </button>
                <button
                  className="btn-primary"
                  onClick={() => handleDownload(previewPaper)}
                  disabled={downloading === previewPaper.id}
                >
                  {downloading === previewPaper.id
                    ? <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} />
                    : <Download size={14} />
                  }
                  <span>Download Full PDF ({previewPaper.fileSize})</span>
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
