import React, { useState } from "react";
import { Plus, Upload, Eye, Edit3, Globe, CheckCircle2, XCircle, Download } from "lucide-react";

const PAPERS = [
  { id:1, exam:"GCE O Level", subject:"Mathematics", year:2023, paper:"Paper 2", code:"0570/2", system:"Anglophone", status:"published", downloads:1420, hasMS:true  },
  { id:2, exam:"BEPC",        subject:"Mathématiques",year:2024, paper:"Épreuve Unique", code:"BEPC-MATH-24", system:"Francophone", status:"published", downloads:2150, hasMS:true  },
  { id:3, exam:"GCE A Level", subject:"Biology",     year:2022, paper:"Paper 1 (MCQ)",   code:"0710/1", system:"Anglophone", status:"published", downloads:980,  hasMS:true  },
  { id:4, exam:"Probatoire",  subject:"Physique",    year:2023, paper:"Série D",          code:"PROB-D-PHY-23", system:"Francophone", status:"published", downloads:1640, hasMS:true  },
  { id:5, exam:"Baccalauréat",subject:"Philosophie", year:2023, paper:"Séries A & C",     code:"BACC-PHILO-23", system:"Francophone", status:"published", downloads:1890, hasMS:false },
  { id:6, exam:"GCE O Level", subject:"Chemistry",   year:2021, paper:"Paper 2",          code:"0515/2", system:"Anglophone", status:"draft",     downloads:1120, hasMS:true  },
];

export function AcademicPapers() {
  const [papers, setPapers] = useState(PAPERS);
  const [showUpload, setShowUpload] = useState(false);

  const togglePublish = (id) => setPapers(p => p.map(x =>
    x.id === id ? { ...x, status: x.status === "published" ? "draft" : "published" } : x
  ));

  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">Past Papers</h1>
          <p className="sa-page-subtitle">Upload, organize, and publish official past examination papers and marking schemes.</p>
          <span className="sa-demo-badge">⚠ Demo Data — PDF storage connects to cloud in Phase 03</span>
        </div>
        <button className="sa-btn sa-btn--primary" onClick={() => setShowUpload(v => !v)}>
          <Upload size={16}/> Upload Paper
        </button>
      </div>

      {showUpload && (
        <div className="sa-form-card">
          <h3 className="sa-form-card__title">Upload Past Paper</h3>
          <div className="sa-form">
            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Examination</label>
                <select className="sa-input">
                  <option>GCE O Level</option><option>GCE A Level</option>
                  <option>BEPC</option><option>Probatoire</option><option>Baccalauréat</option>
                </select>
              </div>
              <div className="sa-form__group">
                <label>Subject</label>
                <select className="sa-input">
                  <option>Mathematics</option><option>Biology</option>
                  <option>Physics</option><option>Chemistry</option>
                </select>
              </div>
            </div>
            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Year</label>
                <input className="sa-input" type="number" placeholder="2024"/>
              </div>
              <div className="sa-form__group">
                <label>Paper Number / Type</label>
                <input className="sa-input" placeholder="Paper 1 / Épreuve Unique"/>
              </div>
            </div>
            <div className="sa-upload-zone">
              <Upload size={28} className="sa-upload-zone__icon"/>
              <p>Drag & drop PDF here or <span className="sa-link">browse</span></p>
              <p className="sa-upload-zone__sub">Max 20 MB · PDF only · Stored securely in cloud</p>
            </div>
            <div className="sa-form__actions">
              <button className="sa-btn sa-btn--ghost" onClick={() => setShowUpload(false)}>Cancel</button>
              <button className="sa-btn sa-btn--primary">Upload & Save Draft</button>
            </div>
          </div>
        </div>
      )}

      <div className="sa-table-wrap">
        <table className="sa-table">
          <thead>
            <tr><th>Exam / Subject</th><th>Year</th><th>System</th><th>Status</th><th>Downloads</th><th>MS</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {papers.map(p => (
              <tr key={p.id} className="sa-table__row">
                <td>
                  <div className="sa-table__two-line">
                    <span>{p.exam}</span>
                    <span className="sa-table__sub">{p.subject} · {p.paper}</span>
                  </div>
                </td>
                <td>{p.year}</td>
                <td><span className={`sa-badge ${p.system==="Anglophone" ? "sa-badge--blue" : "sa-badge--green"}`}>{p.system}</span></td>
                <td><span className={`sa-badge ${p.status==="published" ? "sa-badge--green" : "sa-badge--amber"}`}>{p.status}</span></td>
                <td className="sa-table__center">{p.downloads.toLocaleString()}</td>
                <td className="sa-table__center">
                  {p.hasMS ? <CheckCircle2 size={16} color="#10b981"/> : <XCircle size={16} color="#94a3b8"/>}
                </td>
                <td>
                  <div className="sa-table__actions">
                    <button className="sa-action-btn sa-action-btn--ghost" title="Edit"><Edit3 size={14}/></button>
                    <button
                      className={`sa-action-btn ${p.status==="published" ? "sa-action-btn--red" : "sa-action-btn--green"}`}
                      title={p.status==="published" ? "Unpublish" : "Publish"}
                      onClick={() => togglePublish(p.id)}>
                      {p.status==="published" ? <XCircle size={14}/> : <Globe size={14}/>}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
