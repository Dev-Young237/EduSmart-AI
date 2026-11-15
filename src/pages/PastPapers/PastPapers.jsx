import React, { useState, useMemo } from "react";
import {
  FileText,
  Search,
  Filter,
  Download,
  Eye,
  Bookmark,
  CheckCircle2,
  Calendar,
  Sparkles,
  ExternalLink,
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useLearning } from "../../context/LearningContext";
import { useNotification } from "../../context/NotificationContext";
import { pastPapersData } from "../../data/pastPapersData";
import { Modal } from "../../components/common/Modal";

export function PastPapers() {
  const { t, isFrench } = useLanguage();
  const { savedPapers, toggleSavePaper } = useLearning();
  const { showToast } = useNotification();

  const [searchQuery, setSearchQuery] = useState("");
  const [systemFilter, setSystemFilter] = useState("All");
  const [examFilter, setExamFilter] = useState("All");
  const [subjectFilter, setSubjectFilter] = useState("All subjects");
  const [yearFilter, setYearFilter] = useState("All years");
  const [activeTab, setActiveTab] = useState("all"); // 'all' | 'saved'

  // Document preview modal
  const [previewPaper, setPreviewPaper] = useState(null);

  const filteredPapers = useMemo(() => {
    return pastPapersData.filter((p) => {
      // Tab filter
      if (activeTab === "saved" && !savedPapers.includes(p.id)) {
        return false;
      }
      // System filter
      if (systemFilter !== "All" && p.system !== systemFilter) {
        return false;
      }
      // Exam filter
      if (examFilter !== "All" && p.exam !== examFilter) {
        return false;
      }
      // Subject filter
      if (subjectFilter !== "All subjects" && p.subject !== subjectFilter) {
        return false;
      }
      // Year filter
      if (yearFilter !== "All years" && p.year !== yearFilter) {
        return false;
      }
      // Search
      const searchBlob = `${p.subject} ${p.exam} ${p.year} ${p.code} ${p.description}`.toLowerCase();
      if (searchQuery && !searchBlob.includes(searchQuery.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [pastPapersData, activeTab, savedPapers, systemFilter, examFilter, subjectFilter, yearFilter, searchQuery]);

  const handleDownload = (paper) => {
    showToast(`Downloading ${paper.exam} ${paper.subject} (${paper.year}) — PDF format (${paper.fileSize}).`);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSystemFilter("All");
    setExamFilter("All");
    setSubjectFilter("All subjects");
    setYearFilter("All years");
  };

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
              {t("papers.allPapers")} ({pastPapersData.length})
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

      {/* Papers Grid */}
      <div className="paper-grid" style={{ marginTop: "16px" }}>
        {filteredPapers.map((paper) => {
          const isSaved = savedPapers.includes(paper.id);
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

                <button onClick={() => handleDownload(paper)}>
                  <Download size={13} />
                  <span>{t("papers.downloadPaper")}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPapers.length === 0 && (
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
              <span>Pages: {previewPaper.pages} pages</span>
              <span>Size: {previewPaper.fileSize}</span>
              <span style={{ color: "#059669", fontWeight: 700 }}>✓ Marking Guide Included</span>
            </div>

            {/* Simulated Authenticated Document Viewer */}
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

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
              <small style={{ color: "#94a3b8", fontSize: "10px" }}>
                EduSmart Secure Document Previewer
              </small>
              <div style={{ display: "flex", gap: "8px" }}>
                <button className="btn-outline" onClick={() => setPreviewPaper(null)}>
                  Close
                </button>
                <button className="btn-primary" onClick={() => handleDownload(previewPaper)}>
                  <Download size={14} />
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
