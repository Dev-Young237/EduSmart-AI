# EduSmart AI — Development Roadmap
**Version 1.0 | Phase 01 Output | November 2026**

---

## Overview

```
PHASE 01 — Project Audit          ████████████████████  100%  ✅ Complete
PHASE 02 — Frontend Completion    ░░░░░░░░░░░░░░░░░░░░    0%  🔜 Next
PHASE 03 — Backend & Database     ░░░░░░░░░░░░░░░░░░░░    0%  Pending
PHASE 04 — Core Features          ░░░░░░░░░░░░░░░░░░░░    0%  Pending
PHASE 05 — AI & Mastery Engine    ░░░░░░░░░░░░░░░░░░░░    0%  Pending
PHASE 06 — Cloud Deployment       ░░░░░░░░░░░░░░░░░░░░    0%  Pending
PHASE 07 — Startup Validation     ░░░░░░░░░░░░░░░░░░░░    0%  Pending
```

---

## PHASE 01 — Project Audit ✅

**Deliverables:**
- [x] Full codebase inspection
- [x] `docs/PROJECT_AUDIT.md`
- [x] `docs/PRODUCT_REQUIREMENTS.md`
- [x] `docs/TECHNICAL_ARCHITECTURE.md`
- [x] `docs/DATABASE_DESIGN.md`
- [x] `docs/DEVELOPMENT_ROADMAP.md`

**Complexity:** Low
**Duration:** 1 day
**Dependencies:** None

---

## PHASE 02 — Frontend Completion

**Objective:** Complete the React frontend to production standard, add the two missing
admin dashboards, fix security issues, and add React Router.

**Estimated duration:** 3–4 weeks
**Complexity:** Medium–High

### 2.1 Immediate Security Fixes (Day 1)

| Task | Description |
|------|-------------|
| Fix auto-login | Change `isAuthenticated` default from `true` to `false` |
| Fix auth bypass | Login must fail gracefully if API returns null/error |
| Remove `dist/` from git | Add `dist/` to `.gitignore`; delete from repository |
| Fix MySQL comment | Update `api.js` comment to say PostgreSQL |

### 2.2 Routing (Week 1)

| Task | Description |
|------|-------------|
| Install React Router v6 | `npm install react-router-dom` |
| Migrate page routing | Replace `useState` page switching with `<Routes>` |
| Implement `<ProtectedRoute>` | Redirect to `/login` if not authenticated |
| Implement role guards | `/admin/*` requires `super_admin`, `/academic/*` requires `academic_admin` |
| Handle browser Back button | Deep-linking and history now work correctly |

### 2.3 Super Admin Dashboard (Weeks 2–3)

Build from scratch. The existing student dashboard visual language is the reference.

**Pages to build:**
- `src/pages/SuperAdmin/Overview.jsx` — Platform statistics
- `src/pages/SuperAdmin/UserManagement.jsx` — List, search, suspend users
- `src/pages/SuperAdmin/AdminManagement.jsx` — Create / manage Academic Admins
- `src/pages/SuperAdmin/AuditLogs.jsx` — Searchable event log
- `src/pages/SuperAdmin/PlatformSettings.jsx` — Configuration
- `src/pages/SuperAdmin/AIMonitor.jsx` — AI usage and cost tracking

**Layout:** Distinct sidebar with admin navigation; same design tokens.

### 2.4 Academic Admin Dashboard (Weeks 2–3)

**Pages to build:**
- `src/pages/AcademicAdmin/Overview.jsx` — Content statistics
- `src/pages/AcademicAdmin/SubjectManager.jsx` — Subjects, chapters, topics
- `src/pages/AcademicAdmin/PaperManager.jsx` — Upload and manage past papers
- `src/pages/AcademicAdmin/QuestionManager.jsx` — Create and edit questions
- `src/pages/AcademicAdmin/CourseManager.jsx` — Create and publish courses
- `src/pages/AcademicAdmin/ContentReview.jsx` — Quality control

### 2.5 Student UX Improvements (Week 4)

| Task | Description |
|------|-------------|
| Loading skeleton states | Add to all pages that will fetch API data |
| Error boundary | Wrap each page in `<ErrorBoundary>` |
| Empty states | Meaningful empty states for lists with no data |
| Font loading | Add Google Fonts preconnect to `index.html` |
| i18n coverage audit | Ensure all visible strings go through `t()` |
| Protected route redirects | Show login prompt for unauthenticated access |

### 2.6 CI/CD Extension

| Task | Description |
|------|-------------|
| Add ESLint to CI | `eslint src/` in GitHub Actions |
| Add Prettier check | Formatting enforcement |
| Add `dist/` to `.gitignore` | Prevent build artifacts in git |

**Phase 02 Approval Gate:** All three dashboards (Student, Super Admin, Academic Admin)
must be visually complete with mock data before Phase 03 begins.

---

## PHASE 03 — Backend & Database

**Objective:** Build the Laravel 11 application, PostgreSQL schema, authentication, and
base API endpoints.

**Estimated duration:** 4–6 weeks
**Complexity:** High

### 3.1 Laravel Project Setup (Week 1)

| Task |
|------|
| `composer create-project laravel/laravel edusmart-api` |
| Install Sanctum, Spatie Permission, PestPHP |
| Configure PostgreSQL connection |
| Configure CORS (`config/cors.php`) for Vercel domain |
| Configure Sanctum SPA (`config/sanctum.php`, `SESSION_DOMAIN`) |
| Create base directory structure (Controllers, Requests, Resources, Services) |

### 3.2 Database Migrations (Week 1–2)

Create Laravel migrations for all tables defined in `DATABASE_DESIGN.md`:

```
Phase A: Identity & Access
  - create_users_table (with email_verified_at, status, deleted_at)
  - create_student_profiles_table
  - spatie/laravel-permission migrations (auto-generated)

Phase B: Academic Structure
  - create_educational_systems_table
  - create_examinations_table
  - create_academic_levels_table
  - create_subjects_table
  - create_chapters_table
  - create_topics_table

Phase C: Educational Content
  - create_past_papers_table
  - create_courses_table
  - create_course_chapters_table
  - create_lessons_table
  - create_questions_table
  - create_question_options_table
  - create_answers_table

Phase D: Student Learning
  - create_examination_attempts_table
  - create_student_answers_table
  - create_results_table
  - create_mastery_records_table
  - create_learning_progress_table
  - create_completed_lessons_table
  - create_revision_tasks_table

Phase E: AI
  - create_ai_conversations_table
  - create_ai_conversation_messages_table
  - create_ai_usage_records_table

Phase F: Administration
  - create_audit_logs_table
  - create_subscriptions_table
```

### 3.3 Seeders (Week 2)

| Seeder | Content |
|--------|---------|
| `RolesAndPermissionsSeeder` | super_admin, academic_admin, student roles |
| `EducationalSystemsSeeder` | Anglophone, Francophone |
| `ExaminationsSeeder` | GCE O Level, GCE A Level, BEPC, Probatoire, Baccalauréat |
| `SubjectsSeeder` | Mathematics, Biology, Physics, Chemistry, etc. |
| `SuperAdminSeeder` | Initial super admin account |

### 3.4 Authentication API (Week 2–3)

Build and test all auth endpoints:
- POST `/api/v1/auth/register`
- POST `/api/v1/auth/login`
- POST `/api/v1/auth/logout`
- POST `/api/v1/auth/verify-email`
- POST `/api/v1/auth/forgot-password`
- POST `/api/v1/auth/reset-password`
- GET  `/api/v1/user`

PestPHP tests for all auth flows.

### 3.5 Core API Endpoints (Weeks 3–5)

| Group | Endpoints | Tests |
|-------|-----------|-------|
| Past Papers | List, show, download (signed URL), admin CRUD | Required |
| Courses & Lessons | List, show, complete lesson | Required |
| Revision Planner | CRUD tasks | Required |
| Analytics | Student summary | Required |

### 3.6 Admin API Endpoints (Weeks 4–5)

| Group | Endpoints |
|-------|-----------|
| Subject management | CRUD subjects, chapters, topics |
| Paper management | Upload with S3 storage, publish |
| Question management | CRUD questions and options |
| Course management | CRUD courses, chapters, lessons |
| Super Admin | User management, audit logs, platform stats |

### 3.7 Connect Frontend to Backend (Week 5–6)

- Replace all `AuthContext` mock functions with real API calls
- Replace `LearningContext` localStorage with API calls + optimistic cache
- Connect Past Papers, Courses, Analytics, Mastery Map to real endpoints
- Handle loading and error states throughout the UI
- Configure CORS, CSRF, and cookie handling for Vercel ↔ Render communication

**Phase 03 Approval Gate:** All auth flows working end-to-end with real database.
Student can register, verify email, log in, and load their real data.

---

## PHASE 04 — Core Educational Features

**Objective:** Complete the examination simulator, mastery engine, and admin content tools.

**Estimated duration:** 3–4 weeks
**Complexity:** High

### 4.1 Examination Simulator

| Task |
|------|
| API endpoint to load exam questions from real database |
| Submit answers, auto-score MCQ |
| Written question self-assessment flow |
| Save result to `examination_attempts` + `results` |
| Return per-question feedback |
| Trigger mastery engine update job |

### 4.2 AI Weakness-to-Mastery Engine

| Stage | Backend Implementation |
|-------|----------------------|
| Diagnose | Query `mastery_records` for topics with score < 50% |
| Explain | AI prompt includes weak topic + student level |
| Practice | Return questions from `questions` table for that topic |
| Reassess | Submit targeted attempt; re-score affected topic |
| Update | Queue job: `UpdateMasteryRecordsJob` |
| Recommend | Return next recommended topic or lesson |

### 4.3 Academic Admin Content Tools

| Tool |
|------|
| PDF upload to cloud storage via signed upload URL |
| MCQ question builder with 4-option UI |
| Markdown lesson editor |
| Content publish / unpublish toggle |
| Content search and filter |

**Phase 04 Approval Gate:** An Academic Admin can upload a past paper and create a question.
A Student can take an exam, receive a score, and see their mastery map update.

---

## PHASE 05 — AI Integration

**Objective:** Connect the AI Tutor to a real LLM API via secure backend proxy.

**Estimated duration:** 2–3 weeks
**Complexity:** Medium

### 5.1 Backend AI Proxy

| Task |
|------|
| `AIController::chat()` — validates auth, checks quota, calls LLM API |
| System prompt engineering: level, exam system, language, subject |
| Streaming response (Server-Sent Events or chunked transfer) |
| Token usage logging to `ai_usage_records` |
| Subscription quota enforcement (free: 20/month, premium: unlimited) |
| AI usage dashboard for Super Admin |

### 5.2 LLM Provider Decision

| Provider | Pros | Cons |
|----------|------|------|
| OpenAI GPT-4o | Excellent quality, streaming support | Costs, US-based |
| Google Gemini 1.5 Pro | Strong multilingual French, faster | Quota management |
| Anthropic Claude | Long context, safety | Higher cost |

**Recommendation:** Start with **Gemini 1.5 Pro** for cost and French language quality.
Implement the proxy as provider-agnostic so the model can be changed by environment variable.

### 5.3 Frontend Integration

| Task |
|------|
| Connect `AITutor.jsx` to real `/api/v1/ai/chat` endpoint |
| Implement streaming word-by-word rendering (already has `onChunk` callback) |
| Show AI usage count to student |
| Show "Demo mode" badge when backend unreachable |

**Phase 05 Approval Gate:** A student can ask a question in English and French and receive
a real LLM response. AI usage is logged and quota enforced.

---

## PHASE 06 — Cloud Deployment

**Objective:** Deploy and verify the full stack in production.

**Estimated duration:** 1–2 weeks
**Complexity:** Medium

### 6.1 Render Backend Deployment

| Task |
|------|
| Create Render Web Service (PHP + Docker or native) |
| Set all environment variables (see `TECHNICAL_ARCHITECTURE.md`) |
| Run `php artisan migrate --force` on first deploy |
| Run `php artisan db:seed --class=ProductionSeeder` |
| Verify health check endpoint: `GET /api/health` |
| Test all auth endpoints from Vercel frontend |

### 6.2 Render PostgreSQL

| Task |
|------|
| Create Render Managed PostgreSQL |
| Use internal connection string in Laravel `.env` |
| Verify migrations applied correctly |
| Confirm daily backup schedule |

### 6.3 Cloud File Storage

| Task |
|------|
| Create Cloudflare R2 bucket (or S3 equivalent) |
| Configure Laravel `filesystems.php` for S3 disk |
| Test PDF upload and signed download URL |
| Set CORS on storage bucket for Vercel domain |

### 6.4 Vercel Frontend Deployment

| Task |
|------|
| Configure `VITE_API_BASE_URL` environment variable |
| Verify SPA routing fallback works (already in `vercel.json`) |
| Confirm HTTPS end-to-end |
| Test login flow from production Vercel URL |

### 6.5 CI/CD Final Configuration

| Task |
|------|
| Add backend test job to GitHub Actions |
| Configure Render auto-deploy from `main` branch |
| Confirm Vercel auto-deploy from `main` branch |
| Test full deploy pipeline on a PR merge |

**Phase 06 Approval Gate:** App accessible at production URL. Auth, AI, file download all
verified working. CI/CD pipeline runs green.

---

## PHASE 07 — Startup Validation

**Objective:** Validate the product with real students before public launch.

**Estimated duration:** 2–4 weeks
**Complexity:** Low (product) / High (operations)

### 7.1 Pilot Student Group

| Task |
|------|
| Recruit 20–50 pilot students (GCE O Level and BEPC) |
| Onboard with real accounts |
| Monitor AI usage and costs |
| Collect structured feedback (Google Form or in-app) |
| Identify top 3 bugs and top 3 UX issues |
| Fix critical issues before broader launch |

### 7.2 Content Seeding

| Task |
|------|
| Academic Admin uploads at least 10 real past papers |
| Academic Admin creates at least 5 courses with lessons |
| Academic Admin creates at least 50 questions per supported subject |

### 7.3 Monitoring

| Task |
|------|
| Set up Render health check alerts |
| Monitor Vercel deployment status |
| Monitor AI API costs daily |
| Review error logs weekly |

### 7.4 Subscription Readiness

| Task |
|------|
| Freemium limits verified (AI quota enforced) |
| Payment provider evaluation complete |
| Pricing decision documented |
| Premium upgrade flow designed |

**Phase 07 Completion:** EduSmart AI is live, used by real students, and has a path
to its first paying subscribers.

---

## Complexity & Duration Summary

| Phase | Duration | Complexity | Blocking on |
|-------|----------|------------|-------------|
| 01 — Audit | 1 day | Low | — |
| 02 — Frontend | 3–4 weeks | Medium–High | Phase 01 approval |
| 03 — Backend | 4–6 weeks | High | Phase 02 approval (can run in parallel after Week 1) |
| 04 — Core Features | 3–4 weeks | High | Phase 03 complete |
| 05 — AI | 2–3 weeks | Medium | Phase 03 complete |
| 06 — Deployment | 1–2 weeks | Medium | Phase 04+05 complete |
| 07 — Validation | 2–4 weeks | Low | Phase 06 complete |
| **Total** | **~16–24 weeks** | | |

> [!TIP] Phases 03 and 04 can overlap: the backend team can build the database and auth
> (Phase 03) while the frontend team completes the admin dashboards (Phase 02). Integration
> begins at the end of Phase 03.

---

## Risk Register

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| Backend takes longer than estimated | Medium | High | Start Phase 03 immediately after Phase 01 approval |
| LLM API costs exceed budget | Medium | Medium | Enforce strict per-user quotas; monitor daily |
| Official past papers not available digitally | Medium | High | Contact GBCE / OBC early; use authorized paper sources only |
| Render free tier limits cause performance issues | High | Medium | Upgrade to paid tier before pilot launch |
| No React Router causes poor mobile experience | High | Medium | Fix in Phase 02 Week 1 (high priority) |
| Email verification fails (SMTP not configured) | Low | High | Use Mailgun or Resend from day one of backend |

---

## Immediate Actions (Before Phase 02 Begins)

1. ✅ Approve this audit document
2. ⬜ Fix `isAuthenticated` default to `false` in `AuthContext.jsx`
3. ⬜ Add `dist/` to `.gitignore` and remove from git history
4. ⬜ Push `vercel.json` and docs to repository (resolve the GitHub push issue first)
5. ⬜ Approve technology choices in `TECHNICAL_ARCHITECTURE.md`
6. ⬜ Decide on LLM provider (Gemini / OpenAI / Anthropic)
7. ⬜ Decide on file storage provider (Cloudflare R2 / AWS S3 / Backblaze)
8. ⬜ Begin Laravel backend project setup

---

*This roadmap must be reviewed and approved by the founders before development begins.*
*Progress will be tracked against this document phase by phase.*
