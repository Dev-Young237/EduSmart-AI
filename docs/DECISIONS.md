# EduSmart AI — Architecture Decisions Record

> Record every important technical or product decision.
> Do NOT reverse decisions silently. All changes require documented justification.

---

## Decision 001 — Frontend Framework
**Date:** 2026-11-19
**Decision:** React + Vite
**Rationale:** Existing codebase. Fast HMR, excellent Vercel support, large ecosystem.
**Status:** ✅ Locked

---

## Decision 002 — Frontend Hosting
**Date:** 2026-11-19
**Decision:** Vercel
**Rationale:** Native Vite support, free tier, automatic GitHub deploys, global CDN, SPA rewrite support via `vercel.json`.
**Status:** ✅ Locked

---

## Decision 003 — Backend Framework
**Date:** 2026-11-19
**Decision:** Laravel 11 (PHP)
**Rationale:** Founder-approved. Rich ORM (Eloquent), Sanctum for API tokens, Spatie for RBAC, strong ecosystem for educational SaaS.
**Status:** ✅ Locked

---

## Decision 004 — Backend Hosting
**Date:** 2026-11-19
**Decision:** Render (Web Service)
**Rationale:** Founder-approved. Free tier available, easy environment variable management, managed PostgreSQL available.
**Status:** ✅ Locked

---

## Decision 005 — Database
**Date:** 2026-11-19
**Decision:** PostgreSQL (Render Managed PostgreSQL)
**Rationale:** Founder-approved. No MySQL. PostgreSQL offers superior full-text search, JSONB, better indexing for complex queries.
**Status:** ✅ Locked — MySQL is prohibited

---

## Decision 006 — User Roles
**Date:** 2026-11-19
**Decision:** Three roles only: `super_admin`, `academic_admin`, `student`
**Role values:** lowercase snake_case (enforced in AuthContext, ProtectedRoute, all guards)
**Rationale:** Clean separation of concerns. Super Admin manages platform. Academic Admin manages content. Student consumes.
**Status:** ✅ Locked

---

## Decision 007 — Authentication System
**Date:** 2026-11-19
**Decision:** Laravel Sanctum (token-based API auth)
**Rationale:** Lightweight SPA-first, no overhead of Passport OAuth, integrates with Spatie Permission.
**Status:** ✅ Locked

---

## Decision 008 — Language Support
**Date:** 2026-11-19
**Decision:** Bilingual — English + French
**Rationale:** Cameroon has both Anglophone (GCE system) and Francophone (BEPC/Bac) educational systems. Both must be fully supported.
**Implementation:** `useLanguage()` context with `t()` translation function. All UI strings use translation keys.
**Status:** ✅ Locked

---

## Decision 009 — Educational Systems Supported
**Date:** 2026-11-19
**Decision:** 5 examination systems:
- GCE Ordinary Level (Anglophone)
- GCE Advanced Level (Anglophone)
- BEPC (Francophone, 3ème)
- Probatoire (Francophone, Première)
- Baccalauréat (Francophone, Terminale)
**Rationale:** Covers all major Cameroonian secondary school examinations.
**Status:** ✅ Locked

---

## Decision 010 — React Router Strategy
**Date:** 2026-11-19
**Decision:** URL-based routing via react-router-dom v6. Navigation via `useNavigate()`. Active state derived from `useLocation().pathname`.
**Rationale:** Enables deep links, browser Back button, SEO-friendly URLs, shareable exam/course links.
**Previous approach (rejected):** Internal `setPage()` state — did not change URL, broke browser navigation.
**Status:** ✅ Implemented in Phase 02

---

## Decision 011 — Admin Dashboard Internal Navigation
**Date:** 2026-11-19
**Decision:** Admin dashboards (Super Admin, Academic Admin) use internal `useState` for sub-page switching, NOT React Router sub-routes.
**Rationale:** Admin sub-pages do not need deep-linkable URLs. Simpler implementation, no nested route complexity.
**Status:** ✅ Accepted

---

## Decision 012 — Design System Colors
**Date:** 2026-11-19
**Decision:**
- Student interface: Blue primary (`#3478f6`)
- Super Admin: Red accent
- Academic Admin: Teal accent
- Font stack: DM Sans (body), Manrope (headings), JetBrains Mono (code)
**Status:** ✅ Locked — do not change without designer approval

---

## Decision 013 — LLM Provider ✅ FINALIZED
**Date:** 2026-11-19
**Decision:** Google Gemini API — `gemini-3.8-flash` as default model
**Rationale:**
- Multilingual support (critical for EN/FR bilingual AI Tutor)
- Fast inference, cost-effective for per-student query volume
- `gemini-2.0-flash` confirmed deprecated/shutdown as of June 2026
- `gemini-3.8-flash` is currently supported and available
- Architecture is modular: model ID stored in `.env` as `GEMINI_MODEL=gemini-3.8-flash`
- Future model changes require only an env variable update — no code changes

**Implementation rules:**
- API key stored in Laravel `.env` as `GEMINI_API_KEY`
- All AI requests proxied via `App\Services\AI\GeminiService`
- `AI_PROVIDER` env key allows future provider swap
- Frontend never receives or stores the API key
- Rate limiting and abuse protection handled in Laravel middleware

**Status:** ✅ Locked

---

## Decision 014 — File Storage ✅ FINALIZED
**Date:** 2026-11-19
**Decision:** Cloudflare R2 (S3-compatible API)
**Rationale:**
- Zero egress fees (critical cost saving for PDF downloads at scale)
- S3-compatible — Laravel's built-in `Storage` facade works via `league/flysystem-aws-s3-v3`
- Free 10 GB storage tier
- Credentials never exposed to frontend

**Implementation rules:**
- Credentials in Laravel `.env`: `CLOUDFLARE_R2_ACCESS_KEY`, `CLOUDFLARE_R2_SECRET_KEY`, `CLOUDFLARE_R2_BUCKET`, `CLOUDFLARE_R2_ENDPOINT`
- Laravel disk name: `r2` defined in `config/filesystems.php`
- Presigned URLs used for secure file downloads (time-limited)
- File type validation enforced server-side (PDF, JPEG, PNG only)
- Max upload size: 50 MB per file
- Future: CDN via Cloudflare can be added without changing storage layer

**Status:** ✅ Locked

---

## Decision 015 — Custom Domain ✅ FINALIZED
**Date:** 2026-11-19
**Decision:** Free subdomains initially (Vercel + Render defaults)
- Frontend: `edusmart-ai.vercel.app` (or Vercel-assigned)
- Backend: `edusmart-api.onrender.com` (or Render-assigned)

**Future migration plan (designed in from day 1):**
- All frontend API base URL references use `VITE_API_BASE_URL` env variable
- All CORS origins in Laravel use `FRONTEND_URL` env variable
- Adding `edusmart.cm` requires only: DNS CNAME records + env variable updates
- No code changes required for domain migration

**Status:** ✅ Locked

---

## Decision 016 — Backend Repository Location ✅ FINALIZED
**Date:** 2026-11-19
**Decision:** Separate GitHub repository — `Dev-Young237/EduSmart-API`
**Rationale:**
- Independent CI/CD pipelines (Render auto-deploy on backend push)
- Cleaner separation of concerns
- Different deployment environments and secrets
- API versioning and contracts documented independently

**Repository:** `https://github.com/Dev-Young237/EduSmart-API` (to be created by user)
**Status:** ✅ Locked — repo not yet created (awaiting explicit user authorization)
