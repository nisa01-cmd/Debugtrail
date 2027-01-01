# DebugTrail — Development Log

## Project Overview
Full-stack MERN postmortem tracking app for logging bug entries, root causes, fixes, hit-counter analytics, and reusable debugging checklist templates.

- **Stack:** MongoDB Atlas, Node.js/Express, React/Vite, Tailwind CSS, Zod

## Activity: Backend CRUD, Frontend Integration & End-to-End Verification
- **Files Touched:**
  - `server/src/validators/schemas.js`
  - `server/src/services/bugService.js`, `server/src/services/templateService.js`
  - `server/src/controllers/bugController.js`
  - `server/src/routes/bugRoutes.js`, `server/src/routes/templateRoutes.js`
  - `server/src/app.js`
  - `client/src/services/api.js`
  - `client/src/components/BugForm.jsx`, `client/src/components/BugCard.jsx`, `client/src/components/TemplatesPanel.jsx`
  - `client/src/pages/BugsPage.jsx`, `client/src/App.jsx`
  - `client/vite.config.js`, `client/src/index.css`
- **Issues Resolved:**
  - Updated MongoDB Atlas IP Access List after dynamic IP change.
  - Used PowerShell `Invoke-RestMethod` instead of `curl` alias for API smoke testing.
  - Installed `@tailwindcss/vite` and replaced default Vite starter CSS so layouts render cleanly.
  - Replaced the default Vite template in `client/src/App.jsx` with `BugsPage` and mounted `TemplatesPanel`.
- **Verification:**
  - Confirmed `POST /api/bugs` and `GET /api/bugs` persist in MongoDB Atlas.
  - Verified full browser flow: create postmortem, increment hit counter (`POST /api/bugs/:id/hit`), update status (`PATCH /api/bugs/:id`), search/filter, and persistence across page refresh.
  - Verified Checklist Templates save, persist across refresh, and delete cleanly.

---

## Code0 Activities

### 1. Backend Error-Handling & Middleware Review
- **Files Reviewed:** `server/src/app.js`, `server/src/controllers/bugController.js`
- **Prompted Code0:** Audited error-handling gaps, invalid MongoDB ObjectIds, missing routes (`404`), CORS, and Express rate-limit configuration.
- **Findings:**
  - Confirmed `notFound` (`404`), Mongoose `CastError` (`400`), single-origin `cors()`, and rate limiting were already in place.
  - Flagged that `express.json()` parse errors attach `err.status` (e.g., `400` / `413`), whereas `errorHandler` only read `err.statusCode`, recommending `err.statusCode ?? err.status` before falling back to `500`.
- **Independent Verification:**
  - Tested `Invoke-RestMethod http://localhost:5000/api/bugs/invalid-id` → returned `{"error":"Invalid ID format"}`.
  - Tested malformed JSON via `Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/bugs -ContentType "application/json" -Body "{bad json"` → returned a JSON parse error without crashing the server.
- **Outcome:** Confirmed `404` and ObjectId handling work as expected; documented the `err.status` fallback improvement.

### 2. Zod Validation Schema Audit
- **Files Reviewed:** `server/src/validators/schemas.js`
- **Prompted Code0:** Audited `bug` and `template` Zod schemas for missing length limits, empty-string bugs, whitespace trimming, and duplicate tags.
- **Findings:**
  - Identified that `updateBugSchema = createBugSchema.partial()` still applies create defaults during `PATCH` parsing (for `reproSteps`, `reproSnippet`, `failedAttempts`, `status`, and `severity`).
  - Noted that tags over 10 are silently truncated, there is no per-tag or per-step maximum length, and whitespace-only prose fields (`reproSteps`, `failedAttempts`) are accepted.
  - Confirmed required bug text fields, template name/tag checks, and tag deduplication/normalization are already handled.
- **Independent Verification:** Reviewed the findings against `server/src/validators/schemas.js` and `git status`.
- **Outcome:** Documented schema hardening items under **Known Limitations** in `README.md`.

### 3. Delete Confirmation & In-Flight Button States Check
- **Files Reviewed:** `client/src/components/BugCard.jsx`, `client/src/components/TemplatesPanel.jsx`
- **Prompted Code0:** Requested confirmation prompts before deleting postmortems/templates and disabled buttons while delete/hit requests are in flight.
- **Findings:** Code0 identified that deletion confirmations and pending disabled states were already implemented and pushed in commit `1d5dda8`.
- **Independent Verification:** Spot-checked cancel/confirm deletion prompts and pending button states in the browser.
- **Outcome:** Avoided redundant changes and confirmed UX safeguards were already in place.

### 4. API Smoke-Test Script
- **Files Added:** `server/scripts/smoke-test.js`
- **Prompted Code0:** Created a Node.js smoke-test script testing `GET /api/bugs`, `POST /api/bugs`, `POST /api/bugs/:id/hit`, `PATCH /api/bugs/:id`, and `DELETE /api/bugs/:id` against `http://localhost:5000` with cleanup even if a later check fails.
- **Independent Verification:**
  - Syntax and diff checks passed (`node --check server/scripts/smoke-test.js`, `git diff --check`).
  - Executed `node .\scripts\smoke-test.js` from `server/` against the running API and MongoDB Atlas instance.
- **Outcome:** Added repeatable end-to-end CRUD and hit-counter verification to the repository.