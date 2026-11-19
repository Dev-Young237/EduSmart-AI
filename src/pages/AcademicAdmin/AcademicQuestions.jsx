import React, { useState } from "react";
import { Plus, Edit3, CheckCircle2, XCircle, Globe, HelpCircle } from "lucide-react";

const QUESTIONS = [
  { id:1, type:"mcq",     topic:"Quadratic Equations",  exam:"GCE O Level", prompt:"Solve x² - 5x + 6 = 0",        marks:2, published:true  },
  { id:2, type:"mcq",     topic:"Algebraic Simplification", exam:"GCE O Level", prompt:"Simplify 3(2a-4) - 2(a-5)", marks:2, published:true  },
  { id:3, type:"written", topic:"Pythagoras & Triangles", exam:"GCE O Level",  prompt:"Calculate hypotenuse and area of a right triangle…", marks:5, published:true  },
  { id:4, type:"mcq",     topic:"Fractions",            exam:"BEPC",           prompt:"Écrire A = 3/4 - 1/2 × 5/6 sous forme irréductible", marks:2, published:true  },
  { id:5, type:"written", topic:"Inéquations",          exam:"BEPC",           prompt:"Résoudre 3x - 5 ≤ x + 7",    marks:6, published:true  },
  { id:6, type:"mcq",     topic:"Cellular Respiration", exam:"GCE A Level",    prompt:"Which statement about enzyme inhibition is correct?", marks:2, published:false },
];

export function AcademicQuestions() {
  const [questions, setQuestions] = useState(QUESTIONS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type:"mcq", topic:"", exam:"GCE O Level", prompt:"", marks:2 });

  const togglePublish = id => setQuestions(q => q.map(x =>
    x.id === id ? { ...x, published: !x.published } : x
  ));

  const handleCreate = e => {
    e.preventDefault();
    setQuestions(q => [...q, { id: Date.now(), ...form, published: false }]);
    setForm({ type:"mcq", topic:"", exam:"GCE O Level", prompt:"", marks:2 });
    setShowForm(false);
  };

  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">Question Bank</h1>
          <p className="sa-page-subtitle">Create and manage MCQ and written questions aligned to syllabus topics.</p>
          <span className="sa-demo-badge">⚠ Demo Data — will sync from backend</span>
        </div>
        <button className="sa-btn sa-btn--primary" onClick={() => setShowForm(v => !v)}>
          <Plus size={16}/> New Question
        </button>
      </div>

      {showForm && (
        <div className="sa-form-card">
          <h3 className="sa-form-card__title">Create Question</h3>
          <form className="sa-form" onSubmit={handleCreate}>
            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Type</label>
                <select className="sa-input" value={form.type} onChange={e => setForm(f=>({...f,type:e.target.value}))}>
                  <option value="mcq">Multiple Choice (MCQ)</option>
                  <option value="written">Written / Structured</option>
                </select>
              </div>
              <div className="sa-form__group">
                <label>Examination</label>
                <select className="sa-input" value={form.exam} onChange={e => setForm(f=>({...f,exam:e.target.value}))}>
                  <option>GCE O Level</option><option>GCE A Level</option>
                  <option>BEPC</option><option>Probatoire</option><option>Baccalauréat</option>
                </select>
              </div>
            </div>
            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Topic</label>
                <input className="sa-input" placeholder="e.g. Quadratic Equations" value={form.topic}
                  onChange={e => setForm(f=>({...f,topic:e.target.value}))}/>
              </div>
              <div className="sa-form__group">
                <label>Marks</label>
                <input className="sa-input" type="number" min={1} value={form.marks}
                  onChange={e => setForm(f=>({...f,marks:Number(e.target.value)}))}/>
              </div>
            </div>
            <div className="sa-form__group">
              <label>Question Prompt</label>
              <textarea className="sa-input sa-textarea" rows={3} placeholder="Enter the question text…" value={form.prompt}
                onChange={e => setForm(f=>({...f,prompt:e.target.value}))}/>
            </div>
            <div className="sa-form__actions">
              <button type="button" className="sa-btn sa-btn--ghost" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="sa-btn sa-btn--primary">Save Draft</button>
            </div>
          </form>
        </div>
      )}

      <div className="sa-table-wrap">
        <table className="sa-table">
          <thead>
            <tr><th>Prompt</th><th>Type</th><th>Topic</th><th>Exam</th><th>Marks</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {questions.map(q => (
              <tr key={q.id} className="sa-table__row">
                <td style={{maxWidth:300}}>
                  <div className="sa-table__truncate">{q.prompt}</div>
                </td>
                <td><span className={`sa-badge ${q.type==="mcq" ? "sa-badge--blue" : "sa-badge--violet"}`}>{q.type.toUpperCase()}</span></td>
                <td className="sa-table__muted">{q.topic}</td>
                <td className="sa-table__muted">{q.exam}</td>
                <td className="sa-table__center">{q.marks}</td>
                <td>{q.published
                  ? <span className="sa-badge sa-badge--green">Published</span>
                  : <span className="sa-badge sa-badge--amber">Draft</span>}
                </td>
                <td>
                  <div className="sa-table__actions">
                    <button className="sa-action-btn sa-action-btn--ghost"><Edit3 size={14}/></button>
                    <button
                      className={`sa-action-btn ${q.published ? "sa-action-btn--red" : "sa-action-btn--green"}`}
                      onClick={() => togglePublish(q.id)}>
                      {q.published ? <XCircle size={14}/> : <Globe size={14}/>}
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
