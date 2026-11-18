# EduSmart AI — Technical Architecture
**Version 1.0 | Phase 01 Output | November 2026**

---

## 1. Architecture Overview

```
┌────────────────────────────────────────────────────────────────┐
│                        USERS / BROWSERS                        │
└──────────────────────────┬─────────────────────────────────────┘
                           │ HTTPS
┌──────────────────────────▼─────────────────────────────────────┐
│               FRONTEND — React + Vite                          │
│               Hosted on Vercel (Global CDN)                    │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │ Student  │  │  Super   │  │Academic  │  │  Landing Page  │  │
│  │Dashboard │  │  Admin   │  │  Admin   │  │  Auth Screens  │  │
│  └──────────┘  └──────────┘  └──────────┘  └───────────────┘  │
│                                                                 │
│  React Router v6 • Context API • Lucide React • Recharts       │
│  KaTeX • Vite Build • TailwindCSS or CSS Modules               │
└──────────────────────────┬─────────────────────────────────────┘
                           │ HTTPS REST API + Bearer Token
┌──────────────────────────▼─────────────────────────────────────┐
│               BACKEND — Laravel 11+                             │
│               Hosted on Render (Web Service)                    │
│                                                                 │
│  Auth (Sanctum SPA) • REST API /api/v1/* • Queue Worker        │
│  Role/Permission middleware • File management (storage disk)    │
│                                                                 │
│       ┌──────────────────┐    ┌────────────────────────┐       │
│       │  LLM API Proxy   │    │  Mail Service (SMTP)    │       │
│       │ (OpenAI/Gemini)  │    │  Queued Jobs (Horizon)  │       │
│       └──────────────────┘    └────────────────────────┘       │
└───────┬──────────────────────────────┬──────────────────────────┘
        │ Internal connection URL      │ S3-compatible API
┌───────▼──────────────┐    ┌──────────▼─────────────────────────┐
│  DATABASE             │    │  FILE STORAGE                       │
│  PostgreSQL           │    │  Cloudflare R2 / Backblaze B2 /    │
│  Render Managed DB    │    │  AWS S3 (TBD)                       │
│                       │    │                                     │
│  Migrations via       │    │  Past Papers (PDF)                  │
│  Laravel Eloquent     │    │  Lesson resources                   │
│  ORM                  │    │  User uploads                       │
└───────────────────────┘    └────────────────────────────────────┘
```

---

## 2. Frontend Architecture

### 2.1 Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | React 18 | Existing; production-proven |
| Build tool | Vite 6 | Existing; fast HMR, optimized output |
| Language | JavaScript (JSX) | Existing project; TypeScript migration optional in Phase 03+ |
| Routing | React Router v6 | Needed for deep-linking, protected routes, browser Back |
| Styling | Existing CSS tokens + component CSS modules | Preserves visual identity; avoids full migration risk |
| Icons | lucide-react | Existing; consistent set |
| Math | KaTeX via MathRenderer | Existing; correct implementation |
| Charts | Recharts | Existing; adequate for analytics views |
| HTTP client | Fetch API (via `api.js` service class) | Existing pattern; sufficient |
| Auth tokens | Stored in `httpOnly` cookie (Sanctum SPA) | More secure than localStorage |
| State | React Context API | Adequate for current scale |

### 2.2 Routing Architecture (New — React Router v6)

```
/                           → LandingPage
/login                      → AuthModal (login view)
/register                   → AuthModal (register view)

Protected routes (require valid session):
/dashboard                  → StudentDashboard
/ai-tutor                   → AITutor
/past-papers                → PastPapers
/exam-simulator             → ExamSimulator
/courses                    → Courses
/revision-planner           → RevisionPlanner
/analytics                  → Analytics
/knowledge-map              → KnowledgeMasteryMap
/settings                   → Settings

/admin/*                    → Super Admin Dashboard (role guard: super_admin)
/academic/*                 → Academic Admin Dashboard (role guard: academic_admin)
```

### 2.3 State Management

```
React Context Providers (kept and extended):
├── AuthContext        → user, token, role, login(), logout(), register()
├── LanguageContext    → language, t(), setLanguage()
├── LearningContext    → tasks, stats (backed by API, cached locally)
└── NotificationContext → toast, showToast()
```

> [!IMPORTANT] Token / session storage must move from `localStorage` to httpOnly cookies
> (managed by Laravel Sanctum in SPA mode). The user object (name, role, level) can remain
> in memory / React state but must be loaded from the backend `/api/v1/user` endpoint on
> app initialization.

### 2.4 Frontend Environment Variables

```env
# .env.production (Vercel environment variables)
VITE_API_BASE_URL=https://api.edusmart.cm/api/v1
VITE_AI_BACKEND_URL=https://api.edusmart.cm
VITE_APP_ENV=production
```

---

## 3. Backend Architecture

### 3.1 Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Laravel 11 | Approved in Master Prompt |
| Language | PHP 8.3 | Current stable LTS |
| Authentication | Laravel Sanctum (SPA mode) | Stateful session auth for Vercel SPA + Render API |
| Authorization | Spatie laravel-permission | Role/permission management |
| ORM | Laravel Eloquent | Built into Laravel |
| Database | PostgreSQL | Approved in Master Prompt |
| Queue | Laravel Horizon (Redis) | For email jobs, AI logging |
| File storage | Laravel Filesystem (S3 disk) | Abstracted; swap storage provider without code changes |
| Testing | PestPHP | Modern; expressive; Laravel native |
| Deployment | Render Web Service | Approved in Master Prompt |

### 3.2 API Structure

All API routes are prefixed with `/api/v1/`.

```
Auth
  POST   /api/v1/auth/register
  POST   /api/v1/auth/login
  POST   /api/v1/auth/logout
  POST   /api/v1/auth/verify-email
  POST   /api/v1/auth/forgot-password
  POST   /api/v1/auth/reset-password
  GET    /api/v1/user                      ← current authenticated user

Academic Structure (Academic Admin)
  GET/POST       /api/v1/admin/subjects
  GET/PATCH/DEL  /api/v1/admin/subjects/{id}
  GET/POST       /api/v1/admin/subjects/{id}/chapters
  GET/POST       /api/v1/admin/chapters/{id}/topics

Past Papers (Academic Admin manages; Students read)
  GET    /api/v1/papers                    ← filterable: exam, subject, year, system
  GET    /api/v1/papers/{id}
  GET    /api/v1/papers/{id}/download      ← returns signed storage URL
  POST   /api/v1/admin/papers             ← upload PDF + metadata
  PATCH  /api/v1/admin/papers/{id}
  DELETE /api/v1/admin/papers/{id}

Courses & Lessons
  GET    /api/v1/courses
  GET    /api/v1/courses/{id}
  GET    /api/v1/lessons/{id}
  POST   /api/v1/lessons/{id}/complete     ← marks lesson done; updates progress
  POST   /api/v1/admin/courses            ← Academic Admin creates course
  POST   /api/v1/admin/lessons            ← Academic Admin creates lesson

Exam Simulator
  POST   /api/v1/simulations/start        ← returns question set for given exam
  POST   /api/v1/simulations/{id}/submit  ← scores MCQ; saves result; triggers mastery update
  GET    /api/v1/simulations/history      ← student attempt history

AI Tutor
  POST   /api/v1/ai/chat                  ← proxies to LLM; auth required; usage tracked

Knowledge Mastery Map
  GET    /api/v1/mastery-map              ← computed from real attempt records

Revision Planner
  GET    /api/v1/planner/tasks
  POST   /api/v1/planner/tasks
  PATCH  /api/v1/planner/tasks/{id}
  DELETE /api/v1/planner/tasks/{id}

Analytics
  GET    /api/v1/analytics/summary        ← computed stats for the authenticated student

Super Admin
  GET    /api/v1/superadmin/users
  PATCH  /api/v1/superadmin/users/{id}/suspend
  GET    /api/v1/superadmin/audit-logs
  GET    /api/v1/superadmin/platform-stats
  POST   /api/v1/superadmin/admins        ← create Academic Admin
```

### 3.3 Authentication Flow (Laravel Sanctum SPA)

```
1. Frontend → POST /api/v1/sanctum/csrf-cookie   (get XSRF token)
2. Frontend → POST /api/v1/auth/login             (email, password)
3. Backend  → Validates credentials → Returns httpOnly session cookie
4. Frontend → All subsequent requests include cookie automatically
5. Backend  → Middleware validates session; returns 401 if invalid
6. Logout  → POST /api/v1/auth/logout invalidates server session
```

> [!IMPORTANT] CORS must be configured to allow the exact Vercel domain with
> `supports_credentials = true`. The backend `SESSION_DOMAIN` must be set to
> the production domain (e.g., `.edusmart.cm`).

### 3.4 AI Proxy Architecture

```
Student Browser
     │
     │ POST /api/v1/ai/chat
     │ { prompt, subject, language, level }
     ▼
Laravel Backend (AI Controller)
     │  1. Check authentication
     │  2. Check AI usage quota (subscription plan)
     │  3. Build educational system prompt
     │  4. POST to LLM API (OpenAI / Gemini) — KEY NEVER LEAVES SERVER
     │  5. Log usage record (tokens used, cost)
     │  6. Stream or return response
     ▼
Student Browser receives response
```

> [!CAUTION] The LLM API key must ONLY exist as an environment variable on the Render
> backend. It must never appear in frontend code, build artifacts, or git commits.

---

## 4. Database Architecture Summary

*(Full schema in `DATABASE_DESIGN.md`)*

**Core entity groups:**

```
Identity & Access
  users, student_profiles, roles, permissions, model_has_roles

Academic Structure
  educational_systems, examinations, academic_levels,
  subjects, chapters, topics

Educational Content
  courses, lessons, past_papers, questions, question_options,
  answers, marking_schemes, educational_resources

Student Learning
  examination_attempts, student_answers, results,
  learning_progress, mastery_records, revision_tasks,
  learning_recommendations

AI
  ai_conversations, ai_conversation_messages,
  ai_usage_records, ai_interaction_feedback

Platform Administration
  notifications, user_reports, subscriptions, payments,
  audit_logs
```

---

## 5. File Storage Architecture

**Recommended: Cloudflare R2** (S3-compatible, no egress fees — good for student PDF downloads)
**Alternative: AWS S3** (larger ecosystem, more Render integrations)

```
Storage buckets:
  edusmart-papers/         → Official past papers (private; signed URL access)
  edusmart-resources/      → Lesson attachments (private; signed URL access)
  edusmart-uploads/        → User profile images (public read)
```

Laravel's `Storage::disk('s3')` abstracts the provider. Switching from R2 to S3
requires only environment variable changes.

---

## 6. Cloud Deployment Architecture

### Frontend — Vercel

```yaml
Framework:         Vite
Build command:     npm run build
Output directory:  dist
Environment vars:  VITE_API_BASE_URL, VITE_AI_BACKEND_URL, VITE_APP_ENV
SPA routing:       vercel.json (already configured)
Domains:           edusmart.cm, www.edusmart.cm (future)
```

### Backend — Render Web Service

```yaml
Runtime:           Docker (PHP 8.3 + nginx + php-fpm) OR native PHP buildpack
Start command:     php artisan serve (dev) | php-fpm + nginx (prod)
Health check:      GET /api/health
Environment vars:  APP_KEY, DB_*, REDIS_URL, MAIL_*, AI_API_KEY, AWS_*, SESSION_DOMAIN, FRONTEND_URL
Scaling:           Start with 1 instance; auto-scale on traffic growth
```

### Database — Render PostgreSQL

```yaml
Plan:             Starter → Standard on growth
Connection:       Internal URL (no egress charges within Render)
Backups:          Daily automated backups (Render managed)
Migrations:       php artisan migrate --force (on deploy)
```

---

## 7. CI/CD Pipeline (Extended GitHub Actions)

```yaml
On push to main / PR:
  ├── [Frontend] npm ci → npm run build → verify dist/index.html
  ├── [Frontend] ESLint + optionally Prettier check
  ├── [Backend]  composer install → php artisan test (PestPHP)
  ├── [Backend]  PHP_CS_Fixer / Pint
  └── On merge to main:
        ├── Vercel: auto-deploy (Vercel GitHub integration)
        └── Render: auto-deploy (Render GitHub integration)

Secrets stored in GitHub Actions secrets:
  VERCEL_TOKEN, RENDER_API_KEY (if using manual deploy trigger)
  — NEVER the LLM API key or database password
```

---

## 8. Security Architecture

| Layer | Control |
|-------|---------|
| Transport | HTTPS everywhere; HSTS headers |
| Auth | Laravel Sanctum SPA (httpOnly cookies) |
| Passwords | bcrypt, cost ≥ 12 |
| Authorization | Spatie Role/Permission middleware per route |
| Rate limiting | Laravel `throttle:` middleware on auth endpoints (5/min) |
| Input validation | Laravel Form Request classes on all POST/PATCH |
| File uploads | Mime type validation; max size; virus scan (future) |
| AI proxy | No client-side API key; usage quotas enforced server-side |
| CORS | Explicit allow-list; `supports_credentials` |
| Audit logging | All privileged operations logged to `audit_logs` table |
| Secrets | `.env` file; Render environment variables; never in git |

---

*Approved architecture as per Master Development Prompt.*
*Deviations require CTO-level approval and must be documented.*
