import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Upload, Eye, Edit3, Globe, CheckCircle2, XCircle,
  Loader2, RefreshCw, AlertCircle, FileText, X
} from "lucide-react";
import { papersApi } from "../../services/api";

// ── Demo data fallback ────────────────────────────────────────────────────────
const DEMO_PAPERS = [
  { id: 1, exam_type: "GCE O Level", subject: "Mathematics",    year: 2023, paper_number: "Paper 2",        curriculum_code: "0570/2",          education_system: "Anglophone",  status: "published", download_count: 1420, has_marking_scheme: true  },
  { id: 2, exam_type: "BEPC",        subject: "Mathématiques",   year: 2024, paper_number: "Épreuve Unique", curriculum_code: "BEPC-MATH-24",     education_system: "Francophone", status: "published", download_count: 2150, has_marking_scheme: true  },
  { id: 3, exam_type: "GCE A Level", subject: "Biology",         year: 2022, paper_number: "Paper 1 (MCQ)", curriculum_code: "0710/1",           education_system: "Anglophone",  status: "published", download_count: 980,  has_marking_scheme: true  },
  { id: 4, exam_type: "Probatoire",  subject: "Physique",         year: 2023, paper_number: "Série D",       curriculum_code: "PROB-D-PHY-23",    education_system: "Francophone", status: "published", download_count: 1640, has_marking_scheme: true  },
  { id: 5, exam_type: "Baccalauréat",subject: "Philosophie",      year: 2023, paper_number: "Séries A & C",  curriculum_code: "BACC-PHILO-23",    education_system: "Francophone", status: "published", download_count: 1890, has_marking_scheme: false },
  { id: 6, exam_type: "GCE O Level", subject: "Chemistry",        year: 2021, paper_number: "Paper 2",       curriculum_code: "0515/2",           education_system: "Anglophone",  status: "draft",     download_count: 0,    has_marking_scheme: true  },
];

// ── Upload form default state ─────────────────────────────────────────────────
const EMPTY_FORM = {
  exam_type:        "GCE O Level",
  subject:          "",
  year:             new Date().getFullYear(),
  paper_number:     "",
  curriculum_code:  "",
  education_system: "Anglophone",
  description:      "",
};

export function AcademicPapers() {
  const [papers,      setPapers]      = useState([]);
  const [isLoading,   setIsLoading]   = useState(true);
  const [usingDemo,   setUsingDemo]   = useState(false);
  const [showUpload,  setShowUpload]  = useState(false);

  // Upload form
  const [form,        setForm]        = useState(EMPTY_FORM);
  const [file,        setFile]        = useState(null);        // PDF file object
  const [msFile,      setMsFile]      = useState(null);        // Marking scheme file
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const fileRef = useRef();
  const msRef   = useRef();

  // Publish toggle
  const [togglingId, setTogglingId] = useState(null);

  // ── Fetch papers ──────────────────────────────────────────────────────
  const fetchPapers = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await papersApi.adminList();
      setPapers(res.data?.data || res.data || []);
      setUsingDemo(false);
    } catch {
      setPapers(DEMO_PAPERS);
      setUsingDemo(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchPapers(); }, [fetchPapers]);

  // ── Upload handler ────────────────────────────────────────────────────
  const handleUpload = async (e) => {
    e.preventDefault();
    setUploadError(null);

    if (!file && !usingDemo) {
      setUploadError("Please select a PDF file to upload.");
      return;
    }

    if (usingDemo) {
      // Demo mode: add to local list optimistically
      const newPaper = {
        id:               Date.now(),
        exam_type:        form.exam_type,
        subject:          form.subject || "Unknown",
        year:             Number(form.year),
        paper_number:     form.paper_number,
        curriculum_code:  form.curriculum_code,
        education_system: form.education_system,
        status:           "draft",
        download_count:   0,
        has_marking_scheme: Boolean(msFile),
      };
      setPapers(prev => [newPaper, ...prev]);
      setShowUpload(false);
      setForm(EMPTY_FORM);
      setFile(null);
      setMsFile(null);
      return;
    }

    setIsUploading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("file", file);
      if (msFile) fd.append("marking_scheme", msFile);

      await papersApi.upload(fd);
      await fetchPapers(); // refresh list
      setShowUpload(false);
      setForm(EMPTY_FORM);
      setFile(null);
      setMsFile(null);
    } catch (err) {
      setUploadError(err?.message || "Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  // ── Toggle publish ────────────────────────────────────────────────────
  const handleTogglePublish = async (paper) => {
    if (usingDemo) {
      setPapers(prev => prev.map(p =>
        p.id === paper.id
          ? { ...p, status: p.status === "published" ? "draft" : "published" }
          : p
      ));
      return;
    }
    setTogglingId(paper.id);
    try {
      await papersApi.togglePublish(paper.id);
      await fetchPapers();
    } catch (err) {
      console.error("Toggle publish failed:", err?.message);
    } finally {
      setTogglingId(null);
    }
  };

  const handleFormChange = (field, value) =>
    setForm(prev => ({ ...prev, [field]: value }));

  // ── Render ────────────────────────────────────────────────────────────
  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">Past Papers</h1>
          <p className="sa-page-subtitle">
            Upload, organize, and publish official past examination papers and marking schemes.
          </p>
          {usingDemo && (
            <span className="sa-demo-badge">
              ⚠ Demo Data — PDF storage connects to Cloudflare R2 once backend is deployed
            </span>
          )}
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            className="sa-btn sa-btn--ghost"
            onClick={fetchPapers}
            disabled={isLoading}
            title="Refresh list"
          >
            <RefreshCw size={15} style={{ animation: isLoading ? "spin 1s linear infinite" : "none" }} />
          </button>
          <button
            className="sa-btn sa-btn--primary"
            onClick={() => { setShowUpload(v => !v); setUploadError(null); }}
          >
            <Upload size={16} />
            {showUpload ? "Cancel Upload" : "Upload Paper"}
          </button>
        </div>
      </div>

      {/* Upload Form Panel */}
      {showUpload && (
        <div className="sa-form-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h3 className="sa-form-card__title" style={{ margin: 0 }}>Upload Past Paper</h3>
            <button
              className="sa-action-btn sa-action-btn--ghost"
              onClick={() => { setShowUpload(false); setUploadError(null); }}
            >
              <X size={16} />
            </button>
          </div>

          <form className="sa-form" onSubmit={handleUpload}>
            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Education System</label>
                <select
                  className="sa-input"
                  value={form.education_system}
                  onChange={e => handleFormChange("education_system", e.target.value)}
                >
                  <option value="Anglophone">Anglophone (GCE)</option>
                  <option value="Francophone">Francophone (BEPC/Bacc)</option>
                </select>
              </div>
              <div className="sa-form__group">
                <label>Examination</label>
                <select
                  className="sa-input"
                  value={form.exam_type}
                  onChange={e => handleFormChange("exam_type", e.target.value)}
                >
                  <option>GCE O Level</option>
                  <option>GCE A Level</option>
                  <option>BEPC</option>
                  <option>Probatoire</option>
                  <option>Baccalauréat</option>
                </select>
              </div>
            </div>

            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Subject *</label>
                <input
                  className="sa-input"
                  placeholder="e.g. Mathematics / Mathématiques"
                  value={form.subject}
                  onChange={e => handleFormChange("subject", e.target.value)}
                  required
                />
              </div>
              <div className="sa-form__group">
                <label>Year *</label>
                <input
                  className="sa-input"
                  type="number"
                  min="2000"
                  max={new Date().getFullYear()}
                  placeholder="2024"
                  value={form.year}
                  onChange={e => handleFormChange("year", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Paper Number / Type</label>
                <input
                  className="sa-input"
                  placeholder="Paper 1 / Épreuve Unique"
                  value={form.paper_number}
                  onChange={e => handleFormChange("paper_number", e.target.value)}
                />
              </div>
              <div className="sa-form__group">
                <label>Curriculum Code</label>
                <input
                  className="sa-input"
                  placeholder="e.g. 0570/2 or BEPC-MATH-24"
                  value={form.curriculum_code}
                  onChange={e => handleFormChange("curriculum_code", e.target.value)}
                />
              </div>
            </div>

            {/* PDF Upload Zone */}
            <div className="sa-form__group">
              <label>Past Paper PDF *</label>
              <div
                className="sa-upload-zone"
                onClick={() => fileRef.current?.click()}
                style={{ cursor: "pointer" }}
              >
                {file ? (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#059669" }}>
                    <FileText size={20} />
                    <span style={{ fontSize: "13px", fontWeight: 600 }}>{file.name}</span>
                    <span style={{ fontSize: "11px", color: "#64748b" }}>
                      ({(file.size / 1024 / 1024).toFixed(1)} MB)
                    </span>
                  </div>
                ) : (
                  <>
                    <Upload size={28} className="sa-upload-zone__icon" />
                    <p>Drag & drop PDF here or <span className="sa-link">browse</span></p>
                    <p className="sa-upload-zone__sub">Max 20 MB · PDF only · Stored securely in Cloudflare R2</p>
                  </>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept=".pdf"
                  style={{ display: "none" }}
                  onChange={e => setFile(e.target.files[0] || null)}
                />
              </div>
            </div>

            {/* Marking Scheme Upload Zone */}
            <div className="sa-form__group">
              <label>Marking Scheme PDF <span style={{ color: "#94a3b8", fontWeight: 400 }}>(optional)</span></label>
              <div
                className="sa-upload-zone"
                onClick={() => msRef.current?.click()}
                style={{ cursor: "pointer", padding: "12px 16px" }}
              >
                {msFile ? (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#059669" }}>
                    <FileText size={16} />
                    <span style={{ fontSize: "12px", fontWeight: 600 }}>{msFile.name}</span>
                  </div>
                ) : (
                  <p style={{ margin: 0, fontSize: "12px", color: "#64748b" }}>
                    + Add marking scheme / corrigé (PDF, max 20 MB)
                  </p>
                )}
                <input
                  ref={msRef}
                  type="file"
                  accept=".pdf"
                  style={{ display: "none" }}
                  onChange={e => setMsFile(e.target.files[0] || null)}
                />
              </div>
            </div>

            {uploadError && (
              <div style={{ display: "flex", gap: "8px", alignItems: "center", color: "#dc2626", fontSize: "12px", padding: "8px 12px", backgroundColor: "#fef2f2", borderRadius: "8px" }}>
                <AlertCircle size={14} />
                {uploadError}
              </div>
            )}

            {usingDemo && (
              <div style={{ fontSize: "11px", color: "#92400e", backgroundColor: "#fffbeb", padding: "8px 12px", borderRadius: "8px", border: "1px solid #fde68a" }}>
                ⚠ Demo mode — file will be added to local list only. Real PDF storage requires backend deployment.
              </div>
            )}

            <div className="sa-form__actions">
              <button
                type="button"
                className="sa-btn sa-btn--ghost"
                onClick={() => { setShowUpload(false); setUploadError(null); }}
                disabled={isUploading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="sa-btn sa-btn--primary"
                disabled={isUploading}
                style={{ opacity: isUploading ? 0.7 : 1 }}
              >
                {isUploading
                  ? <><Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> Uploading…</>
                  : <><Upload size={15} /> Upload & Save Draft</>
                }
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "48px", gap: "12px", color: "#64748b" }}>
          <Loader2 size={22} style={{ animation: "spin 1s linear infinite" }} />
          <span>Loading past papers…</span>
        </div>
      )}

      {/* Papers Table */}
      {!isLoading && (
        <div className="sa-table-wrap">
          <table className="sa-table">
            <thead>
              <tr>
                <th>Exam / Subject</th>
                <th>Year</th>
                <th>System</th>
                <th>Status</th>
                <th>Downloads</th>
                <th>MS</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {papers.map(p => {
                const isToggling = togglingId === p.id;
                return (
                  <tr key={p.id} className="sa-table__row">
                    <td>
                      <div className="sa-table__two-line">
                        <span>{p.exam_type || p.exam}</span>
                        <span className="sa-table__sub">
                          {p.subject} · {p.paper_number || p.paper}
                        </span>
                      </div>
                    </td>
                    <td>{p.year}</td>
                    <td>
                      <span className={`sa-badge ${(p.education_system || p.system) === "Anglophone" ? "sa-badge--blue" : "sa-badge--green"}`}>
                        {p.education_system || p.system}
                      </span>
                    </td>
                    <td>
                      <span className={`sa-badge ${p.status === "published" ? "sa-badge--green" : "sa-badge--amber"}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="sa-table__center">
                      {(p.download_count ?? p.downloads ?? 0).toLocaleString()}
                    </td>
                    <td className="sa-table__center">
                      {(p.has_marking_scheme ?? p.hasMS)
                        ? <CheckCircle2 size={16} color="#10b981" />
                        : <XCircle size={16} color="#94a3b8" />
                      }
                    </td>
                    <td>
                      <div className="sa-table__actions">
                        <button className="sa-action-btn sa-action-btn--ghost" title="Edit details">
                          <Edit3 size={14} />
                        </button>
                        <button
                          className={`sa-action-btn ${p.status === "published" ? "sa-action-btn--red" : "sa-action-btn--green"}`}
                          title={p.status === "published" ? "Unpublish" : "Publish"}
                          onClick={() => handleTogglePublish(p)}
                          disabled={isToggling}
                        >
                          {isToggling
                            ? <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} />
                            : p.status === "published" ? <XCircle size={14} /> : <Globe size={14} />
                          }
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {papers.length === 0 && (
            <div className="sa-empty">
              <Upload size={32} />
              <p>No past papers uploaded yet. Click "Upload Paper" to add the first one.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
