# EduSmart AI — NEXT_STEPS
> Last updated: 2026-11-19 Session 04

---

## ✅ PHASE 01 — Project Audit & Documentation — DONE
## ✅ PHASE 02 — Frontend Completion — DONE
## ✅ PHASE 03 — Laravel Backend Scaffold — DONE (local files, push pending)
## ✅ PHASE 04 — Frontend ↔ Backend API Wiring — DONE

---

## IMMEDIATE — Required USER Actions (cannot be automated)

| # | Action | Priority | Status |
|---|--------|----------|--------|
| 1 | Create GitHub repo `Dev-Young237/EduSmart-API` (private or public) | 🔴 High | ⏳ Pending |
| 2 | Push backend: `git init && git add -A && git commit && git remote add origin && git push` from `Desktop\EduSmart-API` | 🔴 High | ⏳ Pending |
| 3 | Connect Render to `EduSmart-API` via Blueprint (`render.yaml` is ready) | 🔴 High | ⏳ Pending |
| 4 | Set Render env vars: `GEMINI_API_KEY`, `CLOUDFLARE_R2_ACCESS_KEY_ID`, `CLOUDFLARE_R2_SECRET_ACCESS_KEY`, `CLOUDFLARE_R2_ENDPOINT`, `FRONTEND_URL` | 🔴 High | ⏳ Pending |
| 5 | Connect Vercel to `Dev-Young237/EduSmart-AI` via GitHub integration | 🔴 High | ⏳ Pending |
| 6 | Set Vercel env var: `VITE_API_BASE_URL` = Render backend URL (e.g. `https://edusmart-api.onrender.com/api/v1`) | 🔴 High | ⏳ Pending |

---

## PHASE 05 — AI & Mastery Engine

| # | Task | Priority | Files | Status |
|---|------|----------|-------|--------|
| 1 | Wire `KnowledgeMasteryMap.jsx` to real topic mastery data from API | 🔴 High | `src/pages/KnowledgeMasteryMap/KnowledgeMasteryMap.jsx` | ⏳ Pending |
| 2 | Add `conversationId` state to `AITutor.jsx` — persist conversation across messages | 🔴 High | `src/pages/AITutor/AITutor.jsx` | ⏳ Pending |
| 3 | Pass student's weak topics as context in AI chat requests (from mastery data) | Medium | `src/pages/AITutor/AITutor.jsx`, `src/services/api.js` | ⏳ Pending |
| 4 | Wire `Analytics.jsx` to real student progress data | Medium | `src/pages/Analytics/Analytics.jsx` | ⏳ Pending |
| 5 | Wire `ExamSimulator.jsx` — connect to exam sessions API (Phase 05) | Medium | `src/pages/ExamSimulator/ExamSimulator.jsx` | ⏳ Pending |

---

## PHASE 06 — Cloud Deployment

| # | Task | Priority | Status |
|---|------|----------|--------|
| 1 | Verify Vercel auto-deploy triggered on push to `main` | 🔴 High | ⏳ Pending |
| 2 | Verify Render deploy completes: migrations run, seed runs | 🔴 High | ⏳ Pending |
| 3 | End-to-end API connectivity test: frontend → backend → database | 🔴 High | ⏳ Pending |
| 4 | End-to-end flow: register → login → AI chat → download paper | 🔴 High | ⏳ Pending |
| 5 | Verify Cloudflare R2 bucket accessible from Render | 🔴 High | ⏳ Pending |

---

## PHASE 07 — Startup Validation

| # | Task | Priority | Status |
|---|------|----------|--------|
| 1 | Mobile responsiveness audit (Lighthouse + manual) | 🔴 High | ⏳ Pending |
| 2 | Lighthouse performance audit (Core Web Vitals) | Medium | ⏳ Pending |
| 3 | Security audit: rate limiting, CORS, input sanitization, exposed keys | 🔴 High | ⏳ Pending |
| 4 | Beta launch checklist: 404 page, error boundaries, empty states | Medium | ⏳ Pending |
| 5 | French language audit — verify all pages render correctly in French | Medium | ⏳ Pending |
