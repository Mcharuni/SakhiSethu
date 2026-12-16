# SakhiSethu — Complete 6-Phase Project Lifecycle & Presentation Guide

> **Portal Name:** SakhiSethu  
> **Slogan:** *“Yatra naryantu pujyante ramante tatra devata”*  
> **Stack:** MERN (MongoDB, Express.js, React, Node.js)

---

## Phase 1: Problem Identification

### 1.1 Identify the Problem
Women across India frequently struggle to locate trustworthy, up-to-date information regarding their constitutional/legal rights, central government welfare schemes, emergency 24x7 helplines, and verified support organizations during moments of need or crisis.

### 1.2 Understand the Target Users
- **Primary Users — Visitors (Public, No Login Required):** Women, families, students, working professionals, and community volunteers seeking quick, confidential access to verified rights, schemes, helplines, and support organizations.
- **Secondary Users — Portal Administrators (Login Required):** Authorized non-profit/portal coordinators responsible for verifying, publishing, updating, and retiring resource entries as government schemes and helplines evolve.

### 1.3 Analyze the Existing System
- Information is scattered across dozens of separate ministry portals (`wcd.gov.in`, `indiacode.nic.in`, `shebox.wcd.gov.in`, `pmmvy.wcd.gov.in`, `cybercrime.gov.in`, `nalsa.gov.in`, etc.).
- Unverified blog posts and social media forwards frequently circulate outdated or incorrect helpline numbers (for example, old numbers like `14408` instead of `1515` for PMMVY, or dissolved bodies like CSWB).
- Many portals require complex navigation or login walls before showing actionable help.

### 1.4 Identify the Gap
There is a clear gap for a **single, calm, dignified, login-free web portal** where every entry is curated from official government/organization sources, searchable by title/category in seconds, and maintainable through a clean admin panel.

### 1.5 Problem Statement
> *Many women do not know where to find reliable, verified information about their legal rights, available government welfare schemes, emergency helplines, or support organizations in one accessible place, while coordinators lack a lightweight system to keep that directory accurate and up to date.*

### 1.6 Proposed Solution
Build **SakhiSethu**, a responsive MERN Stack Women Support & Awareness Portal where visitors can immediately browse, search, filter, bookmark, call, or print verified resources without signing in, and authenticated admins can securely manage the catalog via JWT-protected REST APIs.

---

## Phase 2: Solution Design

### 2.1 Functional Requirements
- **Public Visitor Flows:**
  - View the home page with top slogan, 24x7 emergency bar, Quick Exit safety button, category cards, quick-dial helplines, and featured resources.
  - Browse all resources and filter by 4 categories (`Rights`, `Scheme`, `Helpline`, `Organization`) or `Saved` bookmarks.
  - Search resources by title/keyword and sort by newest or alphabetical (A–Z).
  - View full resource details with one-click call (`tel:`), copy number, official external website link, print guide, and related resources.
- **Admin Flows:**
  - Sign in via `/admin/login` using hashed credentials and receive a JWT token.
  - Access protected `/admin/dashboard`, `/admin/add`, and `/admin/edit/:id` pages.
  - View live category statistics and manage all resources in a filterable table.
  - Create, edit, and delete resources with full client + server validation.

### 2.2 Non-Functional Requirements
- **Security:** Password hashing with `bcryptjs`, stateless JWT Bearer auth, role verification (`role === 'admin'`), input sanitization/regex escaping, CORS configuration, and `.env` secret isolation.
- **Usability & Accessibility:** Calm, dignified **Plum + Dusty Rose + Butter Yellow + Cream** design system, responsive mobile-first layout, keyboard-accessible modals, and Quick Exit (`Esc` twice).
- **Reliability & Data Accuracy:** Every pre-seeded helpline and URL verified against official Government of India portals; graceful loading, empty, and error states.
- **Scope Discipline:** Strictly core MERN stack (no chatbots, maps, email/SMS services, or file uploads).

### 2.3 System Architecture

```mermaid
flowchart LR
    U[Visitor / Admin Browser] -->|React Router + Fetch API| FE[React + Vite Frontend]
    FE -->|REST JSON over HTTP/HTTPS| BE[Express.js REST API]
    BE -->|JWT Auth Middleware| AUTH[Auth Routes /api/auth]
    BE -->|Public Read / Protected Write| RES[Resource Routes /api/resources]
    AUTH -->|Mongoose ODM| DB[(MongoDB / Atlas)]
    RES -->|Mongoose ODM| DB
```

### 2.4 Database Design (Mongoose Schemas)

#### `User` Collection (`server/models/User.js`)
| Field | Type | Validation / Rules |
| --- | --- | --- |
| `name` | String | Required, trimmed, min 2 chars |
| `email` | String | Required, unique, lowercase, valid email format |
| `password` | String | Required, bcrypt-hashed, min 6 chars |
| `role` | String | Enum `['admin']`, default `'admin'` |
| `createdAt` / `updatedAt` | Date | Managed automatically via `timestamps: true` |

#### `Resource` Collection (`server/models/Resource.js`)
| Field | Type | Validation / Rules |
| --- | --- | --- |
| `title` | String | Required, trimmed, 3–160 chars |
| `category` | String | Required, Enum: `'Rights' \| 'Scheme' \| 'Helpline' \| 'Organization'` |
| `description` | String | Required, trimmed, minimum 20 characters |
| `contactNumber` | String | Optional, trimmed, max 40 chars (recommended for Helplines/Organizations) |
| `websiteLink` | String | Optional, validated `http://` or `https://` URL |
| `dateAdded` | Date | Set automatically (`default: Date.now`) |

### 2.5 UI/UX Design System
- **Palette:** Plum `#60365F`, Dark Plum `#392D3B`, Dusty Rose `#D9A7B5`, Rose CTA `#D6678E`, Butter Yellow `#F0D77B`, Cream `#FFF8E8`.
- **Typography:** `Cormorant Garamond` (Sanskrit slogan), `Lora` (headings & brand), `Plus Jakarta Sans` (body & UI controls).

### 2.6 Technology Stack
- **Frontend:** React 19, Vite, React Router DOM, Lucide React, Fetch API.
- **Backend:** Node.js, Express 5, Mongoose 9, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`.
- **Database:** MongoDB (Local / MongoDB Atlas).

---

## Phase 3: Development Summary

1. **Environment Setup:** Node.js + MongoDB configured with isolated `.env` files (`server/.env`, `client/.env`) and `.env.example` templates.
2. **Project Structure:** Separated `client/` (React + Vite) and `server/` (Express + Mongoose) with root `.gitignore` excluding `node_modules/` and `.env`.
3. **Database & Seeding:** Implemented validated Mongoose schemas and `server/seed.js` seeding 1 admin account and 13 fact-checked official resources across all 4 categories.
4. **Backend API:** Implemented `/api/auth/login`, `/api/auth/me`, `/api/health`, and full CRUD `/api/resources` with JWT admin middleware and ObjectId/regex guards.
5. **Frontend & Integration:** Connected all 7 React views (`Home`, `ResourcesList`, `ResourceDetails`, `AdminLogin`, `AdminDashboard`, `ResourceForm`, `NotFound`) to the Express backend via a centralized `async/await` Fetch helper (`client/src/utils/api.js`).

---

## Phase 4: Testing & Verification

### 4.1 Test Cases & Execution Results

| ID | Test Scenario | Expected Outcome | Status |
| --- | --- | --- | --- |
| TC-01 | `GET /api/health` | Returns HTTP 200 `{ status: "ok" }` | **PASS** |
| TC-02 | `GET /api/resources` (Public) | Returns all 13 verified resources without login | **PASS** |
| TC-03 | `GET /api/resources?category=Helpline` | Returns only the 4 verified Helpline entries | **PASS** |
| TC-04 | `GET /api/resources?search=(POSH)` | Escapes regex special chars and returns POSH Act | **PASS** |
| TC-05 | `GET /api/resources/not-a-valid-id` | Returns HTTP 400 cleanly instead of 500 crash | **PASS** |
| TC-06 | `POST /api/resources` without JWT | Rejected with HTTP 401 Unauthorized | **PASS** |
| TC-07 | `POST /api/auth/login` with wrong password | Rejected with HTTP 401 Invalid credentials | **PASS** |
| TC-08 | `POST /api/auth/login` with valid admin | Returns HTTP 200 + JWT token + admin profile | **PASS** |
| TC-09 | `GET /api/auth/me` with valid JWT | Returns HTTP 200 + verified admin record | **PASS** |
| TC-10 | `POST /api/resources` with short desc (<20 chars) / bad URL | Rejected with HTTP 400 validation errors | **PASS** |
| TC-11 | Admin CRUD (`POST` → `GET` → `PUT` → `DELETE`) | Resource created (201), read (200), updated (200), deleted (200), re-read (404) | **PASS** |
| TC-12 | Browser UI: Home, Resources, Search, Details, Admin Login/Dashboard/Add/Logout | All pages render cleanly with zero console errors; protected routes redirect after logout | **PASS** |

### 4.2 Defects Identified & Fixed During Testing
1. **Outdated/Unverified Seed Data:** Replaced outdated PMMVY helpline `14408` → `1515`, corrected PWDVA India Code URL (`18956`), replaced dissolved CSWB with active SEWA, upgraded NCW links to HTTPS.
2. **Invalid ObjectId Crash:** Previously `GET /api/resources/invalid` returned HTTP 500; fixed with `mongoose.Types.ObjectId.isValid` returning HTTP 400.
3. **Regex Injection in Search:** Searching parentheses like `(POSH)` could trigger MongoDB regex errors; fixed with regex escaping.
4. **Missing Role Verification in JWT Middleware:** Added explicit `decoded.role !== 'admin'` check returning HTTP 403.
5. **Frontend Error/404 Handling:** Fixed `ResourceDetails` so missing IDs display a clean Not Found view instead of `Invalid Date`.

---

## Phase 5: Deployment Guide (Free Cloud Hosting)

### Step 1: Cloud Database (MongoDB Atlas)
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist IP access (`0.0.0.0/0` for cloud hosting).
3. Copy the connection string: `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/SakhiSethuDB`.

### Step 2: Deploy Backend API (Render)
1. Push your GitHub repository (ensuring `.env` and `node_modules` are ignored).
2. Create a **New Web Service** on [Render](https://render.com) pointing to the `server` root directory:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add Environment Variables on Render:
   - `MONGO_URI` = your MongoDB Atlas URI
   - `JWT_SECRET` = strong random secret string
   - `CLIENT_ORIGIN` = your deployed Vercel frontend URL (e.g., `https://sakhisethu.vercel.app`)
4. Seed the Atlas database once (run `MONGO_URI="<atlas-uri>" npm run seed` locally or via Render Shell).

### Step 3: Deploy Frontend (Vercel)
1. Import the same GitHub repository on [Vercel](https://vercel.com) with **Root Directory** set to `client`.
2. Add Environment Variable:
   - `VITE_API_URL` = `https://<your-render-service>.onrender.com/api`
3. Add a `client/vercel.json` rewrite (included in this repo!) so React Router client-side URLs like `/resources` and `/admin/login` never 404 on page refresh.
4. Click **Deploy** and verify the live URL.

---

## Phase 6: Presentation Outline (8-Slide Deck Structure)

1. **Slide 1 — Project Introduction:** SakhiSethu name, Sanskrit slogan (*Yatra naryantu pujyante ramante tatra devata*), objective, and MERN stack badge.
2. **Slide 2 — Problem Statement:** Fragmented official resources, outdated helplines online, and lack of a unified login-free portal for women.
3. **Slide 3 — Proposed Solution:** Dual-role design (Visitor no-login browsing + Admin JWT management), 4 verified categories, and dignified Plum/Dusty Rose/Butter Yellow UI.
4. **Slide 4 — System Architecture & Database:** Show the React → Express → MongoDB diagram plus `User` and `Resource` Mongoose schemas.
5. **Slide 5 — Live Application Demonstration:**
   - Show Home page (slogan, Quick Exit, hero illustration, 4 category cards, 24x7 helplines).
   - Filter by category, search `"PMMVY"`, open Resource Details, copy `1515`, bookmark & print preview.
   - Sign in as Admin, show Dashboard stats, test form validation (<20 chars), add/edit/delete a resource, and log out.
6. **Slide 6 — Testing, Results & Fact-Checking:** Share the 12/12 passing test results and highlight how AI-generated data was fact-checked against official government sources (`1515`, `18956`, SEWA).
7. **Slide 7 — Deployment:** Architecture of MongoDB Atlas + Render API + Vercel Frontend with environment variable hygiene.
8. **Slide 8 — Conclusion & Future Enhancements:** Summary of learning outcomes; future roadmap (multilingual regional language support such as Hindi/Telugu/Tamil, state-wise scheme filtering, and WCAG AAA accessibility audit).
