# EduSmart AI — Next Steps

> Ordered task list. Update status after each task completes.
> Status: `Pending` | `In Progress` | `Blocked` | `Completed`

---

## PHASE 02 — Frontend Completion

| # | Task | Priority | Status | Files |
|---|------|----------|--------|-------|
| 1 | Fix Sidebar: `useNavigate` + URL-based active state | 🔴 High | ✅ Completed | `Sidebar.jsx` |
| 2 | Fix Topbar: `useNavigate` + derive title from URL | 🔴 High | ✅ Completed | `Topbar.jsx` |
| 3 | Simplify `StudentShell` — remove `currentPage` state | 🔴 High | ✅ Completed | `App.jsx` |
| 4 | Fix `AuthContext` role casing (`"Student"` → `"student"`) | 🔴 High | ✅ Completed | `AuthContext.jsx` |
| 5 | Fix `AuthModal` — post-login redirect via `useNavigate` | 🔴 High | ✅ Completed | `AuthModal.jsx` |
| 6 | Fix `LandingPage` `onEnterApp` — real navigate via `LandingWrapper` | 🔴 High | ✅ Completed | `App.jsx` |
| 7 | Create continuity docs: `SESSION_LOG`, `NEXT_STEPS`, `DECISIONS` | Medium | ✅ Completed | `docs/` |
| 8 | Build verify (0 errors) | 🔴 High | ✅ Completed | — |
| 9 | Commit + push Phase 02 complete | 🔴 High | ⏳ Pending | — |

---

## PHASE 03 — Laravel Backend & Database

> **BLOCKED** — Awaiting user decisions before starting:

### Decisions needed:
1. **LLM provider** — Which AI provider for the AI Tutor?
   - Option A: Google Gemini API (Pro 1.5 / Flash 2.0)
   - Option B: OpenAI GPT-4o
   - Option C: Anthropic Claude 3.5

2. **File storage** — Where to store uploaded past papers, images?
   - Option A: Cloudflare R2 (cheapest, S3-compatible)
   - Option B: AWS S3
   - Option C: Backblaze B2

3. **Custom domain** — Will a custom domain be used at launch?
   - Option A: `edusmart.cm` (Cameroonian domain)
   - Option B: Use free Vercel + Render subdomains for now
   - Option C: `edusmart-ai.com` or `.app`

4. **Backend repo location** — Where will the Laravel API live?
   - Option A: Separate GitHub repo `Dev-Young237/EduSmart-API` (recommended)
   - Option B: `backend/` subfolder in same repo

### Phase 03 tasks (after decisions):

| # | Task | Priority | Status | Acceptance Criteria |
|---|------|----------|--------|---------------------|
| 1 | `composer create-project laravel/laravel edusmart-api` | 🔴 High | Pending | Project created, runs locally |
| 2 | Install packages: Sanctum, Spatie Permission, Pest | 🔴 High | Pending | All installed, 0 conflicts |
| 3 | Configure `.env`: PostgreSQL, App URL, CORS origins | 🔴 High | Pending | DB connection works |
| 4 | Create all 25+ database migrations | 🔴 High | Pending | `php artisan migrate` runs clean |
| 5 | Seed: roles, permissions, educational systems, exam types | 🔴 High | Pending | Seeders run, DB populated |
| 6 | Auth endpoints: register, login, logout, verify-email | 🔴 High | Pending | Returns correct JWT tokens |
| 7 | `GET /api/v1/user` — authenticated user endpoint | 🔴 High | Pending | Returns user JSON |
| 8 | Role-based middleware for super_admin, academic_admin, student | 🔴 High | Pending | Unauthorized returns 403 |
| 9 | PestPHP tests for all auth flows | Medium | Pending | All tests pass |
| 10 | Deploy to Render (web service + managed PostgreSQL) | 🔴 High | Pending | App accessible at render URL |
| 11 | Configure CORS for Vercel frontend domain | 🔴 High | Pending | Frontend can call API |
| 12 | Update frontend `.env` with API base URL | Medium | Pending | Axios uses real API |

---

## PHASE 04 — Core Educational Features

> Pending Phase 03 completion.

| # | Feature | Priority | Status |
|---|---------|----------|--------|
| 1 | Real past papers CRUD (upload, publish, download) | 🔴 High | Pending |
| 2 | Question bank with subject/chapter/topic tagging | 🔴 High | Pending |
| 3 | Exam Simulator (timed, auto-marked) | 🔴 High | Pending |
| 4 | Course content management | Medium | Pending |
| 5 | Revision Planner — calendar persistence | Medium | Pending |
| 6 | Analytics — real student performance data | 🔴 High | Pending |

---

## PHASE 05 — AI & Mastery Engine

| # | Feature | Priority | Status |
|---|---------|----------|--------|
| 1 | AI Tutor — secure LLM proxy via Laravel | 🔴 High | Pending |
| 2 | Knowledge Mastery Map — real weakness detection | 🔴 High | Pending |
| 3 | Personalized study recommendations | Medium | Pending |
| 4 | Bilingual AI responses (EN/FR) | Medium | Pending |

---

## PHASE 06 — Cloud Deployment

| # | Task | Priority | Status |
|---|------|----------|--------|
| 1 | Frontend: Vercel GitHub integration (auto-deploy on push to main) | 🔴 High | Pending |
| 2 | Backend: Render deploy (Laravel + PostgreSQL) | 🔴 High | Pending |
| 3 | Custom domain configuration (if approved) | Low | Pending |
| 4 | SSL / HTTPS verification | Medium | Pending |
| 5 | Environment variables in Vercel + Render dashboards | 🔴 High | Pending |

---

## PHASE 07 — Startup Validation

| # | Task | Priority | Status |
|---|------|----------|--------|
| 1 | End-to-end flow test (register → verify → study → exam) | 🔴 High | Pending |
| 2 | Mobile responsiveness audit | Medium | Pending |
| 3 | Performance audit (Lighthouse) | Medium | Pending |
| 4 | Security audit (rate limiting, input sanitization, CORS) | 🔴 High | Pending |
| 5 | Subscription / payment flow design | Low | Pending |
| 6 | Beta launch checklist | Low | Pending |
