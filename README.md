# SakhiSethu — Women Support & Awareness Portal

> **“Yatra naryantu pujyante ramante tatra devata”**  
> *(Where women are honored, divinity blossoms there)*  
> **Your Safety. Our Priority. — Awareness • Support • Strength**

- **Project Type:** Individual Full-Stack MERN Project
- **GitHub Repository:** https://github.com/Mcharuni/SakhiSethu
- **Live Application:** Ready for deployment on **Render** (Backend Web Service + Frontend Static Site) with **MongoDB Atlas** (see the complete [Render Deployment Guide](#deployment-guide-mongodb-atlas--render) below).

---

## 1. Project Overview & Problem Statement

Many women across India face difficulty finding trustworthy, up-to-date information about their legal rights, central government welfare schemes, emergency 24x7 helplines, and support organizations in one reliable place. Critical details are often scattered across multiple portals or distorted by outdated social media forwards.

**SakhiSethu** solves this by acting as a single, calm, dignified, and **login-free** support and awareness portal built with the **MERN Stack (MongoDB, Express.js, React, Node.js)**. Any visitor can immediately browse, search, filter, bookmark, call, or print verified official resources without creating an account, while authorized administrators manage and verify all listings through a secure, JWT-protected admin dashboard.

---

## 2. User Roles & Capabilities

| User Role | Authentication | Capabilities |
| --- | --- | --- |
| **Visitor (Public)** | **No login required** | Browse Home page, view all 20 verified resources, filter by category (*Rights*, *Schemes*, *Helplines*, *Organizations*) or *Saved* bookmarks, search by title/keyword, sort (*Newest* / *A–Z*), view full resource details, click-to-call (`tel:`), copy helpline numbers, visit official websites, print guides, and use Quick Exit safety escape. |
| **Administrator** | **JWT Login required** (`/admin/login`) | View real-time category statistics on the Admin Dashboard, filter/search the management table, add new verified resources, edit existing entries, and permanently delete outdated resources with confirmation. |

---

## 3. Key Features

### Public Visitor Experience
- **Top Slogan & 24x7 Emergency Bar:** Displays *“Yatra naryantu pujyante ramante tatra devata”* across every page alongside quick-dial emergency pills (`181` Women Helpline, `1091` Women Police, `112` National Emergency) and a **Quick Exit** safety button (one click or press `Esc` twice to immediately leave the page).
- **Dignified Plum + Dusty Rose + Butter Yellow UI/UX:** Designed with Plum (`#60365F`), Dark Plum (`#392D3B`), Dusty Rose (`#D9A7B5`), Butter Yellow (`#F0D77B`), and warm Cream (`#FFF8E8`) for clarity, readability, and emotional calm.
- **Interactive Navigation:** Features a custom botanical feminine emblem, `Resources ▾` category dropdown, inline quick-search bar, and responsive layout for desktop and mobile.
- **Home Page Highlights:** Bespoke botanical hero banner, 4 category quick-access cards (*Rights*, *Schemes*, *Helplines*, *Support*) with live MongoDB resource counts, a 5-number 24x7 National Helplines quick-dial bar, and featured verified resources.
- **Support & Awareness Directory (`/resources`):** Real-time title/keyword search synced to URL query parameters, category pill filters, sorting (`Newest First` and `Title A–Z`), client-side **Saved Bookmarks** (`localStorage`), and one-click phone copy.
- **Resource Details (`/resources/:id`):** Complete verified description, verified source badge, click-to-call button, copy number button, official external link (`rel="noopener noreferrer"`), **Print Guide** (`window.print()` with clean print stylesheet), and related resources in the same category.

### Administrator Panel & Security
- **Secure Authentication:** Admin passwords are never stored in plain text—hashed with `bcryptjs` and authenticated via `jsonwebtoken` (JWT Bearer token) with automatic session verification (`GET /api/auth/me`).
- **Route & API Protection:** Frontend admin pages are wrapped in `ProtectedRoute`; Express write routes (`POST`, `PUT`, `DELETE`) enforce JWT validation and `role === 'admin'`.
- **Dashboard & CRUD Management:** Category count cards (*Total*, *Rights*, *Schemes*, *Helplines*, *Organizations*), searchable/filterable table, accessible delete confirmation modal, and live success/error notifications.
- **Client & Server Validation:** Enforces required title (3–160 chars), strict 4-category enum, description minimum 20 characters with live character counter, optional contact number with contextual guidance, and valid `http://` / `https://` website URLs.

> **Project Scope Compliance:** Built strictly using core MERN concepts taught in the curriculum—**no chatbots, no maps, no email/SMS services, and no file uploads**.

---

## 4. Verified Official Resources Included (20 Total — 5 per Category)

Every single resource in `server/seed.js` was verified against official Government of India and support organization portals:

- **Women's Rights (5):** Protection of Women from Domestic Violence Act 2005 (PWDVA), Sexual Harassment of Women at Workplace (POSH) Act 2013 & SHe-Box, Maternity Benefit (Amendment) Act 2017, The Dowry Prohibition Act 1961, Right to Free Legal Aid under Section 12(c).
- **Government Schemes (5):** One Stop Centre (Sakhi) Scheme — Mission Shakti, Pradhan Mantri Matru Vandana Yojana (PMMVY — Helpline `1515`), Beti Bachao Beti Padhao (BBBP), Pradhan Mantri Ujjwala Yojana (PMUY — Helpline `14438`), Stand-Up India Scheme (Women Entrepreneurs).
- **24x7 Helplines (5):** Universal Women Helpline (`181`), National Commission for Women 24x7 Helpline (`7827170170` / `14490`), National Cyber Crime Reporting Portal & Helpline (`1930`), Emergency Response Support System (`112`) & Women Police (`1091`), Tele-MANAS Mental Health Helpline (`14416`).
- **Support Organizations (5):** National Commission for Women (NCW), National Legal Services Authority (NALSA — `15100`), SEWA (Self Employed Women's Association), Majlis Legal Centre, SNEHA (Mumbai).

---

## 5. System Architecture & Database Design

```mermaid
flowchart LR
    U[Visitor / Admin Browser] -->|React Router + Fetch API| FE[React + Vite Frontend]
    FE -->|REST JSON over HTTPS| BE[Express.js Backend API]
    BE -->|JWT + bcrypt Auth| AUTH[/api/auth]
    BE -->|Public Read / Admin Write| RES[/api/resources]
    AUTH -->|Mongoose ODM| DB[(MongoDB / Atlas)]
    RES -->|Mongoose ODM| DB
```

### Mongoose Schemas
- **`User` (`server/models/User.js`):** `name` (String, required), `email` (String, required, unique, lowercase), `password` (String, bcrypt-hashed), `role` (`'admin'`), `timestamps`.
- **`Resource` (`server/models/Resource.js`):** `title` (String, required), `category` (Enum: `'Rights' | 'Scheme' | 'Helpline' | 'Organization'`), `description` (String, required, min 20 chars), `contactNumber` (String, optional), `websiteLink` (String, optional, valid `http://`/`https://` URL), `dateAdded` (Date, default `Date.now`).

---

## 6. Technologies Used

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, React Router DOM, Lucide React Icons, Fetch API (`async`/`await`), Custom Responsive CSS |
| **Backend** | Node.js, Express.js, CORS, Dotenv |
| **Database** | MongoDB, Mongoose ODM |
| **Authentication & Security** | `bcryptjs` (password hashing), `jsonwebtoken` (JWT Bearer auth) |

---

## 7. Project Structure

```text
SakhiSethu/
├── client/                         # React + Vite frontend
│   ├── src/
│   │   ├── assets/                 # Bespoke hero illustration (hero-woman.jpg)
│   │   ├── components/             # Navbar.jsx, BrandLogoMark.jsx, ProtectedRoute.jsx
│   │   ├── pages/                  # Home, ResourcesList, ResourceDetails, AdminLogin, AdminDashboard, ResourceForm, NotFound
│   │   ├── utils/                  # api.js (Fetch helper), bookmarks.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
├── server/                         # Node.js + Express REST API
│   ├── config/db.js                # MongoDB connection setup
│   ├── middleware/authMiddleware.js# JWT + admin role protection
│   ├── models/                     # User.js, Resource.js
│   ├── routes/                     # authRoutes.js, resourceRoutes.js
│   ├── seed.js                     # Seeds admin account + 20 verified resources
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── screenshots/                    # Portal screenshots displayed in this README
├── docs/
│   └── PROJECT_LIFECYCLE_GUIDE.md  # Full 6-phase report, test cases & presentation outline
├── .gitignore
└── README.md
```

---

## 8. Environment Variable Names

Create local `.env` files (excluded from Git via `.gitignore`) using the following variable names only (never commit real secret values):

### Backend (`server/.env`)
- `PORT` — Port on which the Express API server runs
- `MONGO_URI` — MongoDB connection string (local MongoDB or MongoDB Atlas)
- `JWT_SECRET` — Secret key used to sign and verify admin JWT tokens
- `CLIENT_ORIGIN` — Allowed frontend origin URL(s) for CORS

### Frontend (`client/.env`)
- `VITE_API_URL` — Base URL of the backend REST API

---

## 9. Local Setup & Running Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Community Server running locally (or a MongoDB Atlas connection string)

### Step 1: Clone the Repository
```bash
git clone https://github.com/Mcharuni/SakhiSethu.git
cd SakhiSethu
```

### Step 2: Configure Environment Files
Create `server/.env` and `client/.env` based on `server/.env.example` and `client/.env.example`.

### Step 3: Start Backend Server & Seed Database (Terminal 1)
```bash
cd server
npm install
npm run seed
npm start
```

### Step 4: Start Frontend Dev Server (Terminal 2)
```bash
cd client
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## 10. Test Admin Login

- **Admin Login URL:** `/admin/login`
- **Email:** `admin@sakhisethu.org`
- **Password:** `Admin@123`

*(Seeded automatically by `npm run seed` in the `server/` directory.)*

---

## 11. REST API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server health check (`status: "ok"`) |
| `POST` | `/api/auth/login` | Public | Authenticates admin credentials and returns a JWT |
| `GET` | `/api/auth/me` | Admin (JWT) | Verifies active JWT and returns admin profile |
| `GET` | `/api/resources` | Public | Returns all resources; supports `?category=`, `?search=`, `?sort=az\|newest` |
| `GET` | `/api/resources/:id` | Public | Returns full details of a single resource by MongoDB ID |
| `POST` | `/api/resources` | Admin (JWT) | Creates a new resource with Mongoose validation |
| `PUT` | `/api/resources/:id` | Admin (JWT) | Updates an existing resource by ID |
| `DELETE` | `/api/resources/:id` | Admin (JWT) | Permanently deletes a resource by ID |

---

## 12. Application Screenshots

### 1. Home Page
Displays the top Sanskrit slogan bar, 24x7 emergency pills, Quick Exit safety button, Plum + Dusty Rose + Butter Yellow navigation bar, bespoke botanical hero section, and 4 quick-access category cards (*Rights*, *Schemes*, *Helplines*, *Support*).
![Home Page](screenshots/01-home-page.png)

### 2. Support & Awareness Directory — All Resources (20 Verified Entries)
Public directory showing live resource count, category filter pills, saved bookmark filter, search box, sort selector, phone copy pills, and detail links.
![All Resources Directory](screenshots/02-resources-all.png)

### 3. Resources List — Women's Rights Filter
Filtered view displaying verified Indian women's legal rights including the Dowry Prohibition Act (1961), Free Legal Aid (Section 12(c)), and PWDVA (2005).
![Women's Rights Filter](screenshots/03-resources-rights.png)

### 4. Resources List — Government Schemes Filter (Sorted A–Z)
Filtered and alphabetically sorted view of verified central government schemes including BBBP, One Stop Centre (Sakhi), and PMMVY (helpline `1515`).
![Government Schemes Filter](screenshots/04-resources-schemes.png)

### 5. Resources List — 24x7 Helplines Filter
Dedicated emergency & support helpline view featuring ERSS `112` / `1091`, NCW 24x7 (`7827170170`), and National Cyber Crime (`1930`) with one-click copy.
![Helplines Filter](screenshots/05-resources-helplines.png)

### 6. Resources List — Support Organizations Filter
Verified statutory commissions and grassroots women's support NGOs including SNEHA, Majlis Legal Centre, and the National Commission for Women (NCW).
![Support Organizations Filter](screenshots/06-resources-organizations.jpg)

### 7. Admin Portal Login
Clean, protected administrator sign-in page with password visibility toggle and reminder that public visitors do not need an account.
![Admin Portal Login](screenshots/07-admin-login.jpg)

### 8. Admin Dashboard (Live Stats & Resource Management Table)
JWT-protected dashboard showing live category metrics (20 total — 5 per category), table search & category filtering, Add New Resource CTA, and View / Edit / Delete actions.
![Admin Dashboard](screenshots/08-admin-dashboard.jpg)

---

## 13. Sample AI Prompts Used & Responsible Fact-Checking Log

Every helpline number, scheme detail, statutory act, and organization website was cross-checked against official Government of India and organization portals before publishing:

1. **Prompt:** *"Generate a MongoDB seed file with verified Indian women's rights, government schemes, 24x7 helplines, and support organizations."*  
   - **What I changed / corrected:** Updated the outdated PMMVY helpline from `14408` to the official active MWCD helpline `1515`, corrected the broken India Code PWDVA handle from `2021` to `18956`, replaced the closed Central Social Welfare Board (CSWB) with verified active NGOs (**SEWA**, **Majlis Legal Centre**, **SNEHA**), and upgraded NCW URLs to HTTPS (`https://www.ncw.nic.in` and `https://www.ncwwomenhelpline.in`).
2. **Prompt:** *"Audit the Express REST API routes and JWT middleware for input validation, error handling, and security edge cases."*  
   - **What I changed / corrected:** Added `mongoose.Types.ObjectId.isValid` guards so invalid IDs return HTTP `400` instead of `500`, escaped regex characters in search queries, enforced `decoded.role === 'admin'` inside `authMiddleware.js`, and allow-listed request body fields on `POST`/`PUT`.
3. **Prompt:** *"Build the SakhiSethu React UI using the Plum (#60365F), Dusty Rose (#D9A7B5), Butter Yellow (#F0D77B), and Cream (#FFF8E8) palette."*  
   - **What I changed / corrected:** Replaced a plain hero text box with a bespoke botanical woman illustration matching the UI mockup, added a `Resources ▾` dropdown and Quick Exit button in the navbar, and replaced browser `window.confirm` with an accessible React confirmation modal.
4. **Prompt:** *"Write an automated API verification suite to test public queries, JWT authorization, schema validation, and admin CRUD."*  
   - **What I changed / corrected:** Executed all 11 API test cases against the live MongoDB-backed Express server (11/11 passed) and confirmed temporary test records were cleaned up afterward.

---

## 14. Deployment Guide (MongoDB Atlas + Render)

Both the Express backend and React frontend can be hosted for free on **Render** using **MongoDB Atlas** as the cloud database:

1. **Database (MongoDB Atlas):** Create a free M0 cluster, create a DB user, allow network access (`0.0.0.0/0`), copy the connection string, and seed it once (`npm run seed` with Atlas `MONGO_URI`).
2. **Backend (Render Web Service):** Connect `https://github.com/Mcharuni/SakhiSethu`, set Root Directory to `server`, Build Command `npm install`, Start Command `npm start`, and add `MONGO_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN` in Render Environment Variables.
3. **Frontend (Render Static Site):** Connect the same repository, set Root Directory to `client`, Build Command `npm run build`, Publish Directory `dist`, add `VITE_API_URL` pointing to your Render backend `/api`, and add a Rewrite Rule (`/*` → `/index.html`) for React Router.

For the full 6-phase lifecycle report (Problem Identification, Solution Design, Testing Summary, and 8-Slide Presentation Outline), see [docs/PROJECT_LIFECYCLE_GUIDE.md](docs/PROJECT_LIFECYCLE_GUIDE.md).
