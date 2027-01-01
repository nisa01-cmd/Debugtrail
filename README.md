# DebugTrail

**DebugTrail** is a full-stack MERN application designed to document technical postmortems, track recurring bug occurrences ("hits"), and manage reusable debugging checklist templates. Instead of losing track of how past errors were solved, DebugTrail gives you a searchable knowledge base of exact error signatures, root causes, and verified fixes.

---

## Table of Contents
1. [Key Features](#key-features)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Prerequisites](#prerequisites)
5. [Local Setup & Installation](#local-setup--installation)
6. [Environment Variables](#environment-variables)
7. [API Documentation](#api-documentation)
8. [Screenshots](#screenshots)
9. [End-to-End Usage & Verification](#end-to-end-usage--verification)
10. [Testing & Known Limitations](#testing--known-limitations)
11. [Code0 Usage Experience](#code0-usage-experience)
12. [Troubleshooting](#troubleshooting)
13. [Development Log](#development-log)

---

## Key Features
- **Postmortem Logging (CRUD):** Record a bug's title, tech stack, exact error signature/stack trace, root cause, fix summary, status (`Suspected`, `Verified Fix`, `Regression Risk`), severity (`Low`, `Medium`, `High`, `Critical`), and tags.
- **Recurring Hit Counter:** Increment a persistent counter (`Hit +1`) whenever you encounter the same bug again so you can spot frequent pain points.
- **Search & Filtering:** Quickly filter logged postmortems by keyword search (`q`), status, or severity.
- **Reusable Checklist Templates:** Create, view, and delete step-by-step debugging checklists grouped by tag (e.g., `#cors`, `#auth`, `#mongodb`).
- **Input Validation & Safety:** Server-side payload validation powered by **Zod** and API rate limiting via `express-rate-limit`.
- **Persistent Cloud Storage:** All postmortems, hit counts, and templates are persisted in **MongoDB Atlas**.

---

## Tech Stack
| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS (`@tailwindcss/vite`), Axios, Lucide Icons |
| **Backend** | Node.js, Express.js, Zod (schema validation), `express-rate-limit`, CORS |
| **Database** | MongoDB Atlas (Mongoose) |

---

## Project Structure
```text
Debugtrail/
├── client/                         # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── BugCard.jsx         # Individual postmortem card (status, Hit +1, delete)
│   │   │   ├── BugForm.jsx         # Form to log a new postmortem
│   │   │   └── TemplatesPanel.jsx  # Checklist templates create/list/delete panel
│   │   ├── pages/
│   │   │   └── BugsPage.jsx        # Main page combining form, filters, bugs, and templates
│   │   ├── services/
│   │   │   └── api.js              # Axios API client (bugsApi & templatesApi)
│   │   ├── App.jsx                 # Root component mounting BugsPage
│   │   └── index.css               # Tailwind CSS entry & base theme styles
│   ├── vite.config.js              # Vite configuration with Tailwind plugin
│   └── package.json
├── docs/                           # UI screenshots for README
│   ├── home.png
│   └── templates.png
├── server/                         # Node.js + Express backend
│   ├── scripts/
│   │   └── smoke-test.js           # API CRUD + hit-counter smoke test script
│   ├── src/
│   │   ├── controllers/            # Request/response handlers
│   │   ├── routes/                 # Express routes (/api/bugs, /api/templates)
│   │   ├── services/               # Database business logic (Mongoose queries)
│   │   ├── validators/
│   │   │   └── schemas.js          # Zod validation schemas
│   │   ├── app.js                  # Express middleware & route mounting
│   │   └── server.js               # Server entry point & DB connection
│   └── package.json
├── .gitignore
├── CODE0_LOG.md                    # Sprint/development activity log
└── README.md

```

---

## Prerequisites

* **Node.js** (v18+ recommended) and **npm**
* A **MongoDB Atlas** account and cluster (with a connection string)
* **Git** (optional, for version control)

---

## Local Setup & Installation

You will run the backend and frontend in **two separate terminals**.

### 1. Clone the Repository

```bash
git clone <your-github-repo-url>
cd Debugtrail

```

### 2. Start the Backend (`server/`)

```bash
cd server
npm install

```

Create a `.env` file inside `server/` (see [Environment Variables](https://www.google.com/search?q=%23environment-variables) below), then start the dev server:

```bash
npm run dev

```

The API will run at `http://localhost:5000`.

### 3. Start the Frontend (`client/`)

Open a **new terminal**, navigate to `client/`, install dependencies, and run Vite:

```bash
cd client
npm install
npm run dev

```

Open the URL printed by Vite in your browser (typically `http://localhost:5173`).

---

## Environment Variables

### Backend (`server/.env`)

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173

```

### Frontend (`client/.env` — *Optional*)

Only needed if your backend runs on a different URL or port:

```env
VITE_API_URL=http://localhost:5000/api

```

---

## API Documentation

### Bugs Endpoints (`/api/bugs`)

| Method | Endpoint | Query / Body | Description |
| --- | --- | --- | --- |
| `GET` | `/api/bugs` | `?q=&status=&severity=` | List all postmortems with optional search & filters |
| `GET` | `/api/bugs/:id` | — | Fetch a single postmortem by MongoDB ID |
| `POST` | `/api/bugs` | JSON payload (validated by Zod) | Create a new bug postmortem |
| `PATCH` | `/api/bugs/:id` | Partial JSON (e.g., `{ "status": "Verified Fix" }`) | Update a postmortem |
| `POST` | `/api/bugs/:id/hit` | — | Increment the `hitCount` by 1 |
| `DELETE` | `/api/bugs/:id` | — | Delete a postmortem |

**Example `POST /api/bugs` payload:**

```json
{
  "title": "CORS preflight blocked",
  "stack": "Express",
  "errorSignature": "Access-Control-Allow-Origin missing",
  "rootCause": "Origin not whitelisted",
  "fixSummary": "Configured cors middleware with CLIENT_ORIGIN",
  "status": "Verified Fix",
  "severity": "Medium",
  "tags": ["cors", "express"]
}

```

### Checklist Templates Endpoints (`/api/templates`)

| Method | Endpoint | Body | Description |
| --- | --- | --- | --- |
| `GET` | `/api/templates` | — | List all saved checklist templates |
| `POST` | `/api/templates` | `{ "name", "tag", "steps": [] }` | Create a new checklist template |
| `DELETE` | `/api/templates/:id` | — | Delete a checklist template |

---

## Screenshots

---

## End-to-End Usage & Verification

To confirm everything is connected properly:

1. **Log a Postmortem:** Fill out the **Log New Postmortem** form and click **Save Postmortem**.
2. **Test Hit Tracking:** Click **Hit +1** on the saved card and confirm the number increments.
3. **Update Status:** Switch the status dropdown (e.g., from `Suspected` to `Verified Fix`).
4. **Search & Filter:** Filter by keyword, status, or severity.
5. **Test Templates:** Scroll to **Checklist Templates**, save a multi-step checklist, refresh the page (`F5`) to confirm persistence, then delete it using the trash icon.

---

## Testing & Known Limitations

### Testing

* **API Smoke Test:** Verified `GET /api/bugs`, `POST /api/bugs`, `POST /api/bugs/:id/hit`, `PATCH /api/bugs/:id`, and `DELETE /api/bugs/:id` (with automatic test-record cleanup) using `node .\scripts\smoke-test.js` inside `server/` against `http://localhost:5000`.
* **Error-Handling Checks:** Verified via PowerShell `Invoke-RestMethod` that invalid MongoDB ObjectIds return `{"error":"Invalid ID format"}` and malformed JSON bodies return a JSON parse error without crashing the server.
* **Manual Browser E2E Checks:** Verified postmortem creation, `Hit +1` persistence, status updates, search/filtering, delete confirmations, disabled button states during in-flight requests, page refresh persistence, and checklist template creation/deletion.

### Known Limitations

* **Single-Workspace App:** No authentication or multi-user permissions (built for individual/local postmortem tracking).
* **Partial Update Defaults:** `updateBugSchema` derives from `createBugSchema.partial()`, so tightening partial `PATCH` schemas remains a follow-up item.
* **Tag & Step Constraints:** Inputs over 10 tags can be truncated rather than rejected, and per-tag/per-step length ceilings can be stricter.
* **In-Memory Rate Limiter:** Default `express-rate-limit` state resets on process restart and is not shared across replicas.
* **No Template Edit Route:** Checklist templates support create, list, and delete only.

---

## Code0 Usage Experience

Used the **Code0** VS Code extension across 4 activities during review and verification:

1. **Backend Error-Handling & Middleware Review** (`server/src/app.js`, `server/src/controllers/bugController.js`)
* **How Code0 helped:** Audited route ordering, `404` handling, Mongoose `CastError`, CORS, and rate limiting, flagging that `express.json()` parse errors set `err.status` while `errorHandler` checked `err.statusCode`.
* **Independent verification:** Tested `/api/bugs/invalid-id` and malformed JSON (`{bad json`) with PowerShell `Invoke-RestMethod`.
* **Outcome:** Confirmed existing `400`/`404` JSON error responses and documented the `err.statusCode ?? err.status` fallback improvement.


2. **Zod Validation Schema Audit** (`server/src/validators/schemas.js`)
* **How Code0 helped:** Audited bug and template schemas for length limits, trimming, tag normalization, and `PATCH` defaults, running a quick check on `createBugSchema.partial()`.
* **Independent verification:** Cross-checked the findings against `server/src/validators/schemas.js` and `git status`.
* **Outcome:** Recorded the partial-update default and tag-limit edge cases in documentation/limitations.


3. **Delete Confirmation & In-Flight Button States Check** (`BugCard.jsx`, `TemplatesPanel.jsx`)
* **How Code0 helped:** Checked whether confirmation prompts and disabled states during hit/delete requests were already in place, pointing to commit `1d5dda8`.
* **Independent verification:** Spot-checked cancel/confirm delete and pending button states in the browser.
* **Outcome:** Avoided redundant edits.


4. **API Smoke-Test Script** (`server/scripts/smoke-test.js`)
* **How Code0 helped:** Created a Node.js smoke-test script covering all five core `/api/bugs` operations with cleanup on failure, and ran `node --check` and `git diff --check`.
* **Independent verification:** Executed `node .\scripts\smoke-test.js` in `server/` against a running API and MongoDB Atlas instance.
* **Outcome:** Added repeatable CRUD and hit-tracking verification.



---

## Troubleshooting

* **MongoDB Atlas connection fails / times out:**
Dynamic home IPs change frequently. Go to **MongoDB Atlas → Security → Network Access** and add your current IP address (or `0.0.0.0/0` for temporary development testing).
* **CORS error in browser console:**
Make sure `CLIENT_ORIGIN` in `server/.env` matches the exact URL Vite prints (e.g., `http://localhost:5173`, with no trailing slash).
* **PowerShell `curl` errors when smoke-testing APIs:**
Windows PowerShell aliases `curl` to `Invoke-WebRequest`. Use `Invoke-RestMethod` instead when testing JSON endpoints from PowerShell.
* **Page looks unstyled / centered:**
Confirm `@tailwindcss/vite` is installed in `client/` and imported in `client/vite.config.js`, and that `client/src/index.css` contains `@import "tailwindcss";`.

---

## Development Log

See [`CODE0_LOG.md`](https://www.google.com/search?q=./CODE0_LOG.md) for detailed sprint progress, files touched, resolved issues, and verification notes.
