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