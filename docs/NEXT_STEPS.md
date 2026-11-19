# EduSmart AI — NEXT_STEPS (Updated after Phase 03 scaffold)
> Last updated: 2026-11-19 Session 03

---

## PHASE 02 — Frontend Completion ✅ DONE

## PHASE 03 — Laravel Backend Scaffold ✅ DONE (local files)

> **Backend files are scaffolded at:** `C:\Users\jasam\OneDrive\Desktop\EduSmart-API\`
> **Status:** Files complete — awaiting `Dev-Young237/EduSmart-API` repo creation by user

### Phase 03 tasks completed ✅
| # | Task | Status |
|---|------|--------|
| 1 | `composer.json` with all dependencies | ✅ Done |
| 2 | `.env.example` — all env vars documented | ✅ Done |
| 3 | `render.yaml` — Render deployment config | ✅ Done |
| 4 | `routes/api.php` — all 30+ endpoints defined | ✅ Done |
| 5 | `config/ai.php` — Gemini model config (swappable) | ✅ Done |
| 6 | `config/filesystems.php` — R2 disk config | ✅ Done |
| 7 | `config/cors.php` — FRONTEND_URL env-driven | ✅ Done |
| 8 | `app/Services/AI/AIProviderInterface.php` | ✅ Done |
| 9 | `app/Services/AI/GeminiService.php` | ✅ Done |
| 10 | `app/Services/Storage/R2StorageService.php` | ✅ Done |
| 11 | `app/Providers/AppServiceProvider.php` — DI + rate limiters | ✅ Done |
| 12 | All 6 database migrations (users, Sanctum, subjects, papers, AI, progress) | ✅ Done |
| 13 | `DatabaseSeeder`, `RolesAndPermissionsSeeder`, `SubjectSeeder` | ✅ Done |
| 14 | Models: User, Subject, Chapter, Topic, PastPaper, AIConversation, AIMessage | ✅ Done |
| 15 | Controllers: Auth, User, AITutor, PastPaper, Subject | ✅ Done |
| 16 | Form Requests: Register, Login, UpdateProfile, ChatRequest | ✅ Done |
| 17 | PestPHP tests: Auth (12 tests) + AITutor (7 tests) | ✅ Done |
| 18 | `README.md` with setup + API docs | ✅ Done |
| 19 | `.gitignore` | ✅ Done |

### Phase 03 tasks PENDING (require user action first):
| # | Task | Blocker | Priority |
|---|------|---------|----------|
| 1 | Create GitHub repo `Dev-Young237/EduSmart-API` | User must create repo | 🔴 High |
| 2 | `git init` + first push to new repo | Repo must exist first | 🔴 High |
| 3 | `composer install` locally (requires PHP 8.2+) | PHP not installed locally | Medium |
| 4 | Local PostgreSQL setup + `php artisan migrate --seed` | Needs local PG + PHP | Medium |
| 5 | Set Render environment variables (sensitive secrets) | User must set in dashboard | 🔴 High |
| 6 | Connect Render to `EduSmart-API` repo (Blueprint deploy) | Repo must exist + be on GitHub | 🔴 High |

---

## PHASE 04 — Wire Frontend to Backend API

> Can begin after Phase 03 is deployed and backend URL is known.

| # | Task | Priority | Status |
|---|------|----------|--------|
| 1 | Add `VITE_API_BASE_URL` to frontend `.env` | 🔴 High | Pending |
| 2 | Create `src/services/api.js` — axios instance with Bearer token interceptor | 🔴 High | Pending |
| 3 | Wire `AuthModal.jsx` login/register to real API | 🔴 High | Pending |
| 4 | Wire `AuthContext` to API — store token in localStorage | 🔴 High | Pending |
| 5 | Wire `Dashboard.jsx` to `GET /api/v1/user` | Medium | Pending |
| 6 | Wire `PastPapers.jsx` to `GET /api/v1/past-papers` | Medium | Pending |
| 7 | Wire `AITutor.jsx` to `POST /api/v1/ai/chat` | 🔴 High | Pending |
| 8 | Wire `Analytics.jsx` to real student progress data | Medium | Pending |

---

## PHASE 05 — AI & Mastery Engine
> Pending Phase 04.

| # | Feature | Priority | Status |
|---|---------|----------|--------|
| 1 | Knowledge Mastery Map — real weakness detection from exam sessions | 🔴 High | Pending |
| 2 | Personalized AI recommendations | Medium | Pending |
| 3 | AI conversation context (remembers student's weak topics) | Medium | Pending |

---

## PHASE 06 — Cloud Deployment
| # | Task | Priority | Status |
|---|------|----------|--------|
| 1 | Frontend: Vercel GitHub integration (auto-deploy) | 🔴 High | Pending |
| 2 | Backend: Render Blueprint deploy | 🔴 High | Pending |
| 3 | Environment variable verification (Vercel + Render) | 🔴 High | Pending |
| 4 | End-to-end API connectivity test (frontend → backend) | 🔴 High | Pending |

---

## PHASE 07 — Startup Validation
| # | Task | Priority | Status |
|---|------|----------|--------|
| 1 | End-to-end flow test: register → verify → AI chat → download paper | 🔴 High | Pending |
| 2 | Mobile responsiveness audit | Medium | Pending |
| 3 | Lighthouse performance audit | Medium | Pending |
| 4 | Security audit: rate limiting, CORS, input sanitization | 🔴 High | Pending |
| 5 | Beta launch checklist | Low | Pending |
