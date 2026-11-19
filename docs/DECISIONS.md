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

## Decision 013 — LLM Provider (PENDING)
**Date:** Pending
**Decision:** Not yet made
**Options:** Google Gemini API | OpenAI GPT-4o | Anthropic Claude 3.5
**Constraint:** Must be called from Laravel backend only. Never expose API keys to frontend.
**Status:** ⏳ Awaiting founder decision

---

## Decision 014 — File Storage (PENDING)
**Date:** Pending
**Decision:** Not yet made
**Options:** Cloudflare R2 | AWS S3 | Backblaze B2
**Use case:** Past paper PDFs, images, course materials
**Status:** ⏳ Awaiting founder decision

---

## Decision 015 — Custom Domain (PENDING)
**Date:** Pending
**Decision:** Not yet made
**Options:** `edusmart.cm` | Vercel/Render free subdomains | other TLD
**Status:** ⏳ Awaiting founder decision

---

## Decision 016 — Backend Repository Location (PENDING)
**Date:** Pending
**Decision:** Not yet made
**Options:**
- Separate repo `Dev-Young237/EduSmart-API` (recommended — cleaner CI/CD separation)
- `backend/` subfolder in same repo
**Status:** ⏳ Awaiting founder decision
