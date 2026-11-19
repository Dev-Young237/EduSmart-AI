import React, { useState } from "react";
import { Plus, BookOpen, Edit3, Globe, XCircle, ChevronDown, ChevronRight } from "lucide-react";

const COURSES = [
  { id:1, name:"Mathematics (GCE O Level & BEPC)", subject:"Mathematics", level:"O Level / BEPC", lessons:14, published:true,  progress:68 },
  { id:2, name:"Biology & Human Physiology",        subject:"Biology",     level:"O Level / BEPC", lessons:12, published:true,  progress:42 },
  { id:3, name:"Physics (Mechanics & Waves)",       subject:"Physics",     level:"A Level / Bacc", lessons:15, published:true,  progress:31 },
  { id:4, name:"Chemistry & Experimental Science",  subject:"Chemistry",   level:"O Level / Prob", lessons:10, published:false, progress:55 },
];

export function AcademicCourses() {
  const [courses, setCourses] = useState(COURSES);
  const [showForm, setShowForm] = useState(false);

  const togglePublish = id => setCourses(c => c.map(x =>
    x.id === id ? { ...x, published: !x.published } : x
  ));

  return (
    <div className="sa-section">
      <div className="sa-page-header">
        <div>
          <h1 className="sa-page-title">Courses & Lessons</h1>
          <p className="sa-page-subtitle">Create courses, organize chapters and lessons, and publish educational content.</p>
          <span className="sa-demo-badge">⚠ Demo Data — will sync from backend</span>
        </div>
        <button className="sa-btn sa-btn--primary" onClick={() => setShowForm(v => !v)}>
          <Plus size={16}/> New Course
        </button>
      </div>

      {showForm && (
        <div className="sa-form-card">
          <h3 className="sa-form-card__title">Create New Course</h3>
          <div className="sa-form">
            <div className="sa-form__row">
              <div className="sa-form__group">
                <label>Course Title (English)</label>
                <input className="sa-input" placeholder="e.g. Physics — Mechanics & Waves"/>
              </div>
              <div className="sa-form__group">
                <label>Subject</label>
                <select className="sa-input">
                  <option>Mathematics</option><option>Biology</option>
                  <option>Physics</option><option>Chemistry</option>
                </select>
              </div>
            </div>
            <div className="sa-form__group">
              <label>Description</label>
              <textarea className="sa-input sa-textarea" rows={2} placeholder="Brief course description…"/>
            </div>
            <div className="sa-form__actions">
              <button className="sa-btn sa-btn--ghost" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="sa-btn sa-btn--primary">Create Course</button>
            </div>
          </div>
        </div>
      )}

      <div className="sa-course-list">
        {courses.map(c => (
          <div key={c.id} className="sa-course-row">
            <div className="sa-course-row__icon"><BookOpen size={20}/></div>
            <div className="sa-course-row__info">
              <div className="sa-course-row__name">{c.name}</div>
              <div className="sa-course-row__meta">
                <span className="sa-tag">{c.subject}</span>
                <span className="sa-tag">{c.level}</span>
                <span className="sa-table__muted">{c.lessons} lessons</span>
              </div>
            </div>
            <div className="sa-course-row__progress">
              <div className="sa-progress-bar">
                <div className="sa-progress-bar__fill" style={{width:`${c.progress}%`}}/>
              </div>
              <span className="sa-table__muted">{c.progress}% content done</span>
            </div>
            <span className={`sa-badge ${c.published ? "sa-badge--green" : "sa-badge--amber"}`}>
              {c.published ? "Published" : "Draft"}
            </span>
            <div className="sa-table__actions">
              <button className="sa-action-btn sa-action-btn--ghost"><Edit3 size={14}/></button>
              <button
                className={`sa-action-btn ${c.published ? "sa-action-btn--red" : "sa-action-btn--green"}`}
                onClick={() => togglePublish(c.id)}>
                {c.published ? <XCircle size={14}/> : <Globe size={14}/>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
