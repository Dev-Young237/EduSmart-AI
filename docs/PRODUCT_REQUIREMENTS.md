# EduSmart AI — Product Requirements Document (PRD)
**Version 1.0 | Phase 01 Output | November 2026**

---

## 1. Product Overview

| Field | Value |
|-------|-------|
| **Product name** | EduSmart AI |
| **Category** | AI-powered Educational Technology Platform |
| **Target market** | Cameroon (Phase 1); pan-African expansion (future) |
| **Primary users** | Secondary-school students |
| **Languages** | English, French |
| **Tagline** | "Your Intelligence. Your Learning. Your Success." |

---

## 2. User Roles

### 2.1 Student
A registered secondary-school student preparing for a Cameroonian national examination.

**Core needs:**
- Understand their weaknesses at topic level
- Access AI-powered explanations in English or French
- Practice past exam questions
- Simulate timed exams
- Track their improvement over time
- Plan their revision schedule

### 2.2 Academic Admin
A platform staff member responsible for educational content quality.

**Core needs:**
- Manage the academic structure (subjects, chapters, topics)
- Upload and organize past examination papers
- Create and curate questions and marking schemes
- Publish courses and lessons
- Maintain content accuracy for official Cameroonian exams

### 2.3 Super Admin
A platform owner or technical administrator with full platform authority.

**Core needs:**
- Monitor the health and usage of the platform
- Manage all user accounts
- Create and manage Academic Admin accounts
- Control platform configuration
- Review security and audit events
- Manage subscriptions

---

## 3. Supported Examination Systems

| System | Type | Language |
|--------|------|----------|
| GCE Ordinary Level | Anglophone | English |
| GCE Advanced Level | Anglophone | English |
| BEPC (Brevet d'Études du Premier Cycle) | Francophone | French |
| Probatoire | Francophone | French |
| Baccalauréat | Francophone | French |

The platform must handle both Anglophone and Francophone educational structures within
one unified application without requiring students to switch between separate products.

---

## 4. Functional Requirements

### 4.1 Authentication & Account Management

| ID | Requirement | Priority |
|----|-------------|----------|
| AUTH-01 | Students can register with name, email, password, educational system, level, and school | Must Have |
| AUTH-02 | Email verification required before account activation | Must Have |
| AUTH-03 | Secure login with email and password | Must Have |
| AUTH-04 | Secure logout that invalidates the server session | Must Have |
| AUTH-05 | Password recovery via email link with time-limited token | Must Have |
| AUTH-06 | Password reset using validated token | Must Have |
| AUTH-07 | Passwords hashed with bcrypt (never stored in plaintext) | Must Have |
| AUTH-08 | JWT or Sanctum token stored securely; not role-mutable from client | Must Have |
| AUTH-09 | Account suspension by Super Admin blocks login | Must Have |
| AUTH-10 | Super Admin can create Academic Admin accounts directly | Must Have |
| AUTH-11 | Profile update (name, school, level, language preference) | Should Have |
| AUTH-12 | Avatar / profile photo upload | Could Have |

### 4.2 Student — Dashboard

| ID | Requirement | Priority |
|----|-------------|----------|
| STU-DASH-01 | Personalized welcome with student name | Must Have |
| STU-DASH-02 | Real learning progress metrics from backend | Must Have |
| STU-DASH-03 | Display current exam system and level | Must Have |
| STU-DASH-04 | Recent activity feed | Should Have |
| STU-DASH-05 | AI-generated daily learning recommendation | Should Have |
| STU-DASH-06 | Upcoming revision tasks (from Revision Planner) | Should Have |

### 4.3 Student — AI Tutor

| ID | Requirement | Priority |
|----|-------------|----------|
| AI-01 | Student sends a question; AI responds in chosen language | Must Have |
| AI-02 | Responses are pedagogically appropriate for exam level | Must Have |
| AI-03 | AI context includes subject, level, and exam system | Must Have |
| AI-04 | Conversation history preserved within session | Must Have |
| AI-05 | Streaming response delivery for perceived speed | Should Have |
| AI-06 | LaTeX math rendered correctly in responses | Must Have |
| AI-07 | AI usage monitored and limited per subscription plan | Must Have |
| AI-08 | AI response clearly distinguished from verified content | Must Have |
| AI-09 | Feedback mechanism ("Was this helpful?") | Should Have |

### 4.4 Student — Past Papers

| ID | Requirement | Priority |
|----|-------------|----------|
| PP-01 | Browse papers filtered by exam, subject, year, type | Must Have |
| PP-02 | View paper metadata (year, paper number, page count) | Must Have |
| PP-03 | Download PDF (authorized users; gated by subscription) | Must Have |
| PP-04 | Bookmark / save papers to personal list | Should Have |
| PP-05 | Track which papers the student has attempted | Should Have |
| PP-06 | Search papers by keyword | Should Have |

### 4.5 Student — Exam Simulator

| ID | Requirement | Priority |
|----|-------------|----------|
| ES-01 | Select exam, subject, year to start a simulation | Must Have |
| ES-02 | Countdown timer matching real exam duration | Must Have |
| ES-03 | MCQ selection with answer persistence between questions | Must Have |
| ES-04 | Written question display with self-marking reference | Must Have |
| ES-05 | Submit exam and receive immediate auto-score for MCQ | Must Have |
| ES-06 | View per-question feedback and explanation after submission | Must Have |
| ES-07 | Result saved to student history | Must Have |
| ES-08 | Performance breakdown by topic after each attempt | Must Have |
| ES-09 | Mastery engine updated after each completed simulation | Must Have |

### 4.6 Student — Courses & Lessons

| ID | Requirement | Priority |
|----|-------------|----------|
| CRS-01 | Browse courses organized by subject and level | Must Have |
| CRS-02 | View chapters and lessons within a course | Must Have |
| CRS-03 | Mark a lesson as complete | Must Have |
| CRS-04 | End-of-lesson quiz with immediate feedback | Must Have |
| CRS-05 | Resume progress (last lesson visited) | Must Have |
| CRS-06 | Bookmark lessons for later review | Should Have |
| CRS-07 | Course progress percentage calculated from completed lessons | Must Have |

### 4.7 Student — Revision Planner

| ID | Requirement | Priority |
|----|-------------|----------|
| RP-01 | Create revision tasks with title, subject, priority, and date | Must Have |
| RP-02 | Mark tasks as complete | Must Have |
| RP-03 | Delete tasks | Must Have |
| RP-04 | Filter tasks by subject or status | Should Have |
| RP-05 | Tasks persisted in backend (not lost between devices) | Must Have |

### 4.8 Student — Analytics

| ID | Requirement | Priority |
|----|-------------|----------|
| AN-01 | Score trajectory over time (chart) | Must Have |
| AN-02 | Subject performance breakdown | Must Have |
| AN-03 | Identified strengths (topics with high accuracy) | Must Have |
| AN-04 | Identified weaknesses (topics with low accuracy) | Must Have |
| AN-05 | Weekly study hours chart | Should Have |
| AN-06 | All data computed from real attempt records | Must Have |

### 4.9 Student — Knowledge Mastery Map

| ID | Requirement | Priority |
|----|-------------|----------|
| KM-01 | Visualize mastery by subject → chapter → topic → concept | Must Have |
| KM-02 | Each concept shows: mastery status, score, syllabus reference | Must Have |
| KM-03 | Three mastery states: Mastered / Learning / Needs Work | Must Have |
| KM-04 | Mastery status computed from real assessment evidence | Must Have |
| KM-05 | "Next recommended action" link per weak concept | Must Have |
| KM-06 | Past paper reference shown per concept | Should Have |

### 4.10 Academic Admin

| ID | Requirement | Priority |
|----|-------------|----------|
| AA-01 | Academic Admin dashboard overview with content statistics | Must Have |
| AA-02 | Create, edit, organize subjects by exam system and level | Must Have |
| AA-03 | Create, edit chapters and topics within subjects | Must Have |
| AA-04 | Upload past papers (PDF) with metadata | Must Have |
| AA-05 | Create MCQ and written questions with explanations | Must Have |
| AA-06 | Associate questions with topics and mastery concepts | Must Have |
| AA-07 | Create and publish courses with chapters and lessons | Must Have |
| AA-08 | Publish / unpublish content | Must Have |
| AA-09 | View and correct content quality issues | Should Have |

### 4.11 Super Admin

| ID | Requirement | Priority |
|----|-------------|----------|
| SA-01 | Platform overview dashboard (users, activity, AI usage) | Must Have |
| SA-02 | View, search, filter all user accounts | Must Have |
| SA-03 | Suspend and reactivate student accounts | Must Have |
| SA-04 | Create and manage Academic Admin accounts | Must Have |
| SA-05 | View platform audit logs | Must Have |
| SA-06 | Monitor AI usage and spending | Should Have |
| SA-07 | Manage subscription plans | Should Have |
| SA-08 | View and handle user complaints | Should Have |

---

## 5. Non-Functional Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-01 | Page load time (initial) | < 3 seconds on 3G |
| NFR-02 | API response time (95th percentile) | < 1 second |
| NFR-03 | AI response time (first token) | < 3 seconds |
| NFR-04 | Uptime | ≥ 99.5% |
| NFR-05 | Mobile responsiveness | Fully responsive down to 360px |
| NFR-06 | HTTPS only | All traffic, no HTTP |
| NFR-07 | Password hashing | bcrypt, cost factor ≥ 12 |
| NFR-08 | Rate limiting on auth endpoints | ≤ 5 attempts / minute |
| NFR-09 | Input validation | All backend inputs validated and sanitized |
| NFR-10 | CORS policy | Frontend domain only |

---

## 6. Out of Scope (Initial Release)

The following items are explicitly **not** in scope for the MVP release:

- Parent dashboard or parent account type
- School / institution dashboard
- Live tutoring or video calling
- Peer-to-peer study groups
- Payment processing (architecture only, no live integration)
- Mobile native app (iOS / Android)
- Offline mode
- AI essay or structured-answer automated grading
- Third-party SSO (Google, Facebook login)

These items may be added in future phases without requiring a full redesign.

---

*This PRD is based on the Phase 01 audit of the existing repository and the Master Development Prompt.*
*It must be reviewed and approved by the founders before Phase 02 begins.*
