# EduSmart AI — Premium AI-Powered Educational Platform

> **"Learn Smarter. Understand Better. Pass Higher."**  
> Cameroon's premier bilingual AI-driven adaptive learning and examination preparation platform for secondary school students.

---

## 1. Executive Overview & Mission

**EduSmart AI** is engineered specifically for secondary school students across Cameroon, bridging the gap between classroom teaching and examination excellence. It provides comprehensive, bilingual academic preparation across both the **Anglophone** and **Francophone** sub-systems of education through a unified, high-performance web platform.

### Supported Examination Systems

| Sub-System | Target Examinations | Classes / Levels Covered |
| :--- | :--- | :--- |
| **Anglophone** (Cameroon GCE Board) | • GCE Ordinary Level<br>• GCE Advanced Level | Form 1 – Form 5 (O Level)<br>Lower & Upper Sixth (A Level) |
| **Francophone** (DECC & OBC) | • B.E.P.C.<br>• Probatoire (Séries A, C, D, TI)<br>• Baccalauréat (Séries A, C, D, TI) | Classes de 4ème & 3ème<br>Classe de Première<br>Classe de Terminale |

---

## 2. Platform Architecture & Feature Set

### A. Public Landing Page
- **Hero Presentation**: Value proposition, dual-system examination badges, student learning statistics (94.8% pass rate, 25k+ students).
- **Curriculum Highlights**: Granular mapping to Cameroon Ministry of Secondary Education (MINESEC) syllabi.
- **Interactive Previews**: Live previews of the Knowledge Mastery Map and timed Exam Simulator.
- **Student Testimonials**: Authentic experiences from students in Douala, Yaoundé, Bamenda, Buea, and Bafoussam.
- **Bilingual FAQ & Professional Footer**: Quick answers regarding curriculum alignment and mobile optimization.

### B. Student Dashboard
- **Personalized Greeting**: Dynamic welcome banner with orbital illustration, achievement badges, and current study metrics.
- **AI Personalized Insights**: Actionable guidance highlighting exact high-yield topics (e.g. *"Your Mathematics performance improved by 12% this month. Focusing on quadratic equations will solidify your Grade A readiness"*).
- **Key Academic Metrics**: Overall Score (%), Exam Readiness (%), Study Streak (days), and Learning Points.
- **Subject Progress & Upcoming Tasks**: Interactive task toggling and direct shortcuts to courses and analytics.

### C. AI Tutor (Pedagogical Study Partner)
- **Mathematical Typography (KaTeX)**: Renders complex LaTeX equations (e.g. $x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$, $\sum \vec{F} = m \vec{a}$, $6CO_2 + 6H_2O \rightarrow C_6H_{12}O_6 + 6O_2$).
- **Subject Context Switching**: Mathematics, Physics, Biology, Chemistry, Literature, and General.
- **Image & Document Attachment**: Interface for attaching homework photos and exam question scans.
- **Clean Service Separation**: Frontend communicates through `src/services/aiService.js`, strictly separating UI from inference engines without exposing API secrets.
- **Pedagogical Fallback Engine**: Generates step-by-step reasoning and worked examples in both English and French.

### D. Knowledge Mastery Map — *Signature Feature*
- **Visual Learning Hierarchy**: Subject $\rightarrow$ Chapter $\rightarrow$ Topic $\rightarrow$ Atomic Learning Concept.
- **3 Distinct Mastery States**:
  1. 🟢 **Mastered (80%+)**: Confirmed exam ready.
  2. 🔵 **Currently Learning (50–79%)**: Active practice recommended.
  3. 🟠 **Needs Improvement (<50%)**: High-yield revision priority.
- **Concept Deep-Dive Drawer**: Click any concept node to view MINESEC syllabus reference, theoretical breakdown, linked lesson, focused quiz, and past exam questions.

### E. Examination Simulator
- **Real Countdown Timer**: Ticking timer with auto-submit on expiration.
- **Question Navigator**: Real-time state indicators (Current, Answered, Unanswered).
- **Multiple-Choice & Written Questions**: Answer persistence across navigation with live autosave indicator.
- **Automated Grading & Performance Analysis**: Detailed score report, estimated grades (Grade A / Mention Très Bien), question-by-question corrections, official solutions, and targeted revision recommendations.
- **Celebration Feedback**: Confetti animation triggered upon passing score milestones.

### F. Courses & Lessons
- **Structured Syllabus**: Organized by official MINESEC chapters.
- **Multi-Modal Content**: Video lecture simulator, written summaries, and explicit learning objectives.
- **Comprehension Check Quizzes**: Instant answer validation with explanatory rationale.
- **Progress Tracking & Bookmarks**: Lesson completion states persisted in local storage.

### G. AI Revision Planner
- **Interactive Weekly Timetable**: Day-by-day task planning.
- **Task Management**: Add, complete, and delete revision goals with priority tags (High / Medium / Normal).
- **Official Exam Countdown**: Live widget tracking days until examination sessions.

### H. Performance Analytics
- **Visual Trajectory (Recharts)**: Historical monthly performance curve.
- **Weekly Study Distribution**: Bar chart comparing daily study hours against targets.
- **Strengths & Weaknesses Intelligence**: AI-identified mastery areas and high-yield topics needing attention.
- **Diagnostic Disclaimer**: Explicitly identifies readiness estimates as predictive indicators.

### I. Settings & Student Profile
- **Bilingual Interface Switcher**: Instant live toggle between English and French.
- **Academic Profile**: Target examination, school, and region configuration.
- **Notification Preferences**: Daily study digests, countdown alerts, and AI insights.

---

## 3. Directory Structure

```
EduSmart AI/
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI automated pipeline
├── scripts/
│   └── test-verification.js     # 120+ Automated data and rendering tests
├── src/
│   ├── assets/                  # Brand vectors, icons, and illustrations
│   ├── components/
│   │   ├── common/              # Badge, Modal, MathRenderer (KaTeX)
│   │   └── layout/              # Sidebar, Topbar, NotificationDrawer
│   ├── context/
│   │   ├── AuthContext.jsx       # Student auth, system, and examination level
│   │   ├── LanguageContext.jsx   # Bilingual EN / FR dictionary provider
│   │   ├── LearningContext.jsx   # Tasks, streaks, points, and exam records
│   │   └── NotificationContext.jsx # Toast alerts and notification center
│   ├── data/
│   │   ├── analyticsData.js      # Score curves, strengths, and study hours
│   │   ├── coursesData.js        # Chapters, lessons, quizzes, objectives
│   │   ├── examSimulatorData.js  # Timed GCE & BEPC mock exams and keys
│   │   ├── masteryMapData.js     # Multi-level Knowledge Mastery Map
│   │   ├── pastPapersData.js     # Bilingual official examination archive
│   │   └── translations.js       # Complete bilingual dictionary
│   ├── pages/
│   │   ├── AITutor/              # Chat UI, LaTeX formulas, attachments
│   │   ├── Analytics/            # Recharts graphs, mastery indices
│   │   ├── Auth/                 # Login, Registration, Verification modal
│   │   ├── Courses/              # Course catalogue & lesson viewer
│   │   ├── Dashboard/            # Student dashboard, AI insights banner
│   │   ├── ExamSimulator/        # Real timer, navigator, detailed corrections
│   │   ├── KnowledgeMasteryMap/  # Signature visual syllabus tree
│   │   ├── LandingPage/          # Public-facing responsive homepage
│   │   ├── PastPapers/           # Search, system filter, PDF preview
│   │   ├── RevisionPlanner/      # Weekly calendar, tasks, countdown
│   │   └── Settings/             # Profile, language, exam preferences
│   ├── services/
│   │   ├── aiService.js          # AI inference proxy & pedagogical engine
│   │   ├── api.js                # Laravel REST API integration contracts
│   │   └── storageService.js     # LocalStorage state persistence
│   ├── styles/
│   │   ├── global.css            # Base typography, resets, animations
│   │   └── variables.css         # Design tokens (colors, shadows, radii)
│   ├── App.jsx                   # Central page router & global providers
│   ├── main.jsx                  # React application entry point
│   └── styles.css                # Component layout and responsive rules
├── .env.example                  # Environment configuration example
├── .gitignore                    # Production git ignore specification
├── index.html                    # HTML5 template with KaTeX and Google Fonts
├── package.json                  # Dependencies and build scripts
├── README.md                     # Comprehensive platform documentation
└── vite.config.js                # Rollup code-splitting & build optimization
```

---

## 4. Getting Started Locally

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation

1. Clone or extract the project repository:
```bash
cd "EduSmart AI"
```

2. Install all dependencies:
```bash
npm install
```

3. Configure environment variables (optional for local development):
```bash
cp .env.example .env.local
```

4. Launch the local development server:
```bash
npm run dev
```

Open your browser at `http://localhost:5173` to interact with EduSmart AI.

---

## 5. Verification & Testing

Run the automated test suite to verify bilingual parity, exam calculation logic, and KaTeX rendering:

```bash
npm test
```

### Production Build

Compile the optimized production bundles:

```bash
npm run build
```

Verify the production build locally:

```bash
npm run preview
```

---

## 6. Deployment Guide

### Deploying to Vercel
1. Connect your GitHub repository to Vercel.
2. Set **Framework Preset** to `Vite`.
3. Set **Build Command** to `npm run build` and **Output Directory** to `dist`.
4. Deploy with one click.

### Deploying to Netlify
Create a `netlify.toml` file in the root (or configure in the Netlify web UI):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 7. Backend & API Integration Contracts

EduSmart AI is designed to integrate cleanly with a **Laravel 11+ REST API** and a **MySQL** database:

### Recommended Endpoints
- `POST /api/v1/auth/register` — Create student with educational system & target level.
- `POST /api/v1/auth/login` — Authenticate and issue Bearer token.
- `GET /api/v1/mastery-map` — Retrieve student's current concept mastery tree.
- `POST /api/v1/simulations/start` — Initialize a timed examination session.
- `POST /api/v1/simulations/{id}/submit` — Grade answers and update readiness score.
- `POST /api/v1/ai/chat` — Secure server-side proxy for OpenAI / Gemini / Claude API queries.

---

## 8. License & Attribution

Designed and developed for **EduSmart AI Inc.**  
All examination structures aligned with Cameroon **MINESEC**, the **Cameroon GCE Board**, and the **Office du Baccalauréat du Cameroun (OBC)**.
