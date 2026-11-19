import React, { useState } from "react";
import { Plus, ChevronDown, ChevronRight, Edit3, Trash2 } from "lucide-react";

const INITIAL = [
  { id: 1, code: "MATH", name: "Mathematics", nameFr: "Mathématiques", system: "Both", active: true,
    chapters: [
      { id: 11, title: "Algebra & Polynomials", topics: ["Quadratic Equations","Simultaneous Equations","Polynomials"] },
      { id: 12, title: "Trigonometry & Geometry", topics: ["SOH CAH TOA","Sine & Cosine Rule","Vectors"] },
    ]},
  { id: 2, code: "BIO",  name: "Biology",     nameFr: "SVTEEHB",        system: "Both", active: true,
    chapters: [
      { id: 21, title: "Cell Biology", topics: ["Cell Ultrastructure","Photosynthesis","Respiration"] },
    ]},
  { id: 3, code: "PHY",  name: "Physics",     nameFr: "Physique",       system: "Both", active: true,
    chapters: [
      { id: 31, title: "Mechanics", topics: ["Kinematics","Newton's Laws","Energy & Work"] },
    ]},
];

export function AcademicSubjects() {
  const [subjects, setSubjects] = useState(INITIAL);
  const [expanded, setExpanded] = useState({});

  const toggle = (id) => setExpanded(e => ({ ...e, [id]: !e[id] }));

  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">Subjects & Topics</h1>
          <p className="sa-page-subtitle">Manage the academic structure: subjects, chapters, and topics for all exam systems.</p>
          <span className="sa-demo-badge">⚠ Demo Data — will sync from backend</span>
        </div>
        <button className="sa-btn sa-btn--primary"><Plus size={16}/> Add Subject</button>
      </div>

      <div className="sa-subject-list">
        {subjects.map(subj => (
          <div key={subj.id} className="sa-subject-card">
            <div className="sa-subject-card__header" onClick={() => toggle(subj.id)}>
              <div className="sa-subject-card__title-row">
                {expanded[subj.id] ? <ChevronDown size={18}/> : <ChevronRight size={18}/>}
                <div className="sa-subject-card__code">{subj.code}</div>
                <div>
                  <div className="sa-subject-card__name">{subj.name}</div>
                  <div className="sa-subject-card__namefr">{subj.nameFr}</div>
                </div>
              </div>
              <div className="sa-subject-card__meta">
                <span className={`sa-badge ${subj.active ? "sa-badge--green" : "sa-badge--amber"}`}>
                  {subj.active ? "Active" : "Inactive"}
                </span>
                <span className="sa-badge sa-badge--blue">{subj.system}</span>
                <button className="sa-action-btn sa-action-btn--ghost" onClick={e => e.stopPropagation()}>
                  <Edit3 size={14}/>
                </button>
              </div>
            </div>

            {expanded[subj.id] && (
              <div className="sa-subject-card__body">
                {subj.chapters.map(ch => (
                  <div key={ch.id} className="sa-chapter-row">
                    <div className="sa-chapter-row__title">📂 {ch.title}</div>
                    <div className="sa-chapter-row__topics">
                      {ch.topics.map(t => <span key={t} className="sa-tag">{t}</span>)}
                      <button className="sa-tag sa-tag--add"><Plus size={11}/> Topic</button>
                    </div>
                    <button className="sa-action-btn sa-action-btn--ghost"><Edit3 size={13}/></button>
                  </div>
                ))}
                <button className="sa-btn sa-btn--ghost sa-btn--sm" style={{marginTop:8}}>
                  <Plus size={14}/> Add Chapter
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
