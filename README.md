# SakhiSethu — Women Support & Awareness Portal

> **“Yatra naryantu pujyante ramante tatra devata”**  
> *Your Safety. Our Priority. — Awareness • Support • Strength*

- **Project Type:** Individual
- **Repository:** https://github.com/Mcharuni/SakhiSethu
- **Live Application:** https://sakhisethu.onrender.com/
- **Live Health Check API:** https://sakhisethu.onrender.com/api/health

---

## Project Description

**SakhiSethu** is a full-stack **MERN** (MongoDB, Express.js, React, Node.js) web application that provides women with reliable, barrier-free access to verified information on Indian women’s legal rights, central government schemes, 24x7 toll-free helplines, and support organizations. Any visitor can browse, search, filter, and inspect full resource details without creating an account, while an authenticated administrator can securely add, edit, and delete entries through a JWT-protected dashboard.

---

## Features

### Visitor Features (No Login Required)
- **Top Slogan & 24x7 Emergency Strip:** Displays the portal slogan *“Yatra naryantu pujyante ramante tatra devata”*, one-click emergency numbers (`181`, `1091`, `112`), and a **Quick Exit** safety button (click or press `Esc` twice).
- **Editorial Overview Home Page:** Features an asymmetric *Jharokha*-arched hero with kinetic typography & scroll-reveal animations, a 4-pillar Bento overview (*Women's Rights*, *Government Schemes*, *24x7 Helplines*, *Support Organizations*), the **National Initiatives for Women** showcase (BBBP, PMUY, Lakhpati Didi, Nari Shakti Vandan Adhiniyam with official Government of India photographs in `client/public/images/` and automatic fallback), and a compact **Home Page Overview** trust summary strip.
- **Resources Directory (`/resources`):** Openly accessible without login—includes the 24x7 National Emergency & Legal Aid Helplines quick-dial hub, category filters (*Women's Rights*, *Schemes*, *Helplines*, *Organizations*, or *Saved* bookmarks), search by title/keyword, sort by newest or alphabetical (A–Z), and one-click phone number copy.
- **Resource Details Page:** Full verified description, click-to-call (`tel:`), copy contact number, official external website link, bookmark toggle (`localStorage`), print-friendly guide (`window.print()`), and related resources.

### Admin Features (JWT Protected)
- **Admin Login & Logout:** Passwords hashed with `bcryptjs`; stateless session authentication using `jsonwebtoken` (JWT) verified via `GET /api/auth/me`.
- **Protected Frontend Routes & APIs:** Admin routes guarded by `ProtectedRoute`; write APIs (`POST`, `PUT`, `DELETE`) protected by Express JWT middleware checking `role === 'admin'`.
- **Admin Dashboard:** Live category statistics (20 seeded verified resources — 5 per category), searchable and category-filterable management table, and accessible delete confirmation modal.
- **Add / Edit Resource Forms:** Client-side and Mongoose schema validation (required title, valid category enum, description minimum 20 characters with live counter, optional contact number, valid `http://` or `https://` website URL).

> **Scope Compliance:** Built strictly with core MERN stack fundamentals—no chatbots, maps, email/SMS services, or file uploads.

---

## Technologies Used

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, React Router DOM, Lucide React, Fetch API (`async`/`await`), Custom CSS |
| **Backend** | Node.js, Express.js, CORS, Dotenv |
| **Database** | MongoDB, Mongoose ODM |
| **Security & Auth** | `bcryptjs` (password hashing), `jsonwebtoken` (JWT Bearer authentication) |

---

## Project Structure

```text
SakhiSethu/
├── client/                         # Frontend (React + Vite)
│   ├── public/images/              # Official GoI National Initiatives photos (BBBP, PMUY, Lakhpati Didi, Nari Shakti)
│   ├── src/
│   │   ├── assets/                 # Hero botanical illustration
│   │   ├── components/             # Navbar, BrandLogoMark, InitiativeCard, ProtectedRoute, RevealOnScroll, ScrollProgressBar
│   │   ├── pages/                  # Home, ResourcesList, ResourceDetails, AdminLogin, AdminDashboard, ResourceForm, NotFound
│   │   ├── utils/                  # api.js (Fetch API helper), bookmarks.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                         # Backend (Node.js + Express + MongoDB)
│   ├── config/                     # db.js, seedData.js, autoSeed.js
│   ├── middleware/                 # authMiddleware.js (JWT + Admin role guard)
│   ├── models/                     # User.js, Resource.js
│   ├── routes/                     # authRoutes.js, resourceRoutes.js
│   ├── seed.js                     # Seeds admin + 20 verified official resources (5 per category)
│   ├── server.js                   # Express REST API + production static server
│   ├── .env.example
│   └── package.json
├── screenshots/                    # Application & Postman API testing screenshots
│   └── postman/                    # Verified Postman endpoint screenshots
├── docs/
│   └── PROJECT_LIFECYCLE_GUIDE.md  # Full 6-phase documentation, testing & deployment guide
├── package.json                    # Root Render build/start scripts
├── render.yaml                     # Render single-service deployment blueprint
├── .gitignore
└── README.md
```

---

## Environment Variable Names

Create local `.env` files (never committed to GitHub) with the following variable names:

### Server (`server/.env`)
- `PORT` — Port number for the Express backend server
- `MONGO_URI` — MongoDB connection string (local MongoDB or MongoDB Atlas)
- `JWT_SECRET` — Secret key used to sign and verify admin JWT tokens
- `CLIENT_ORIGIN` — Allowed frontend origin URL for CORS

### Client (`client/.env`)
- `VITE_API_URL` — Base URL of the Express REST API

*(See `server/.env.example` and `client/.env.example` for placeholder templates. Real `.env` files and `node_modules/` are excluded via `.gitignore`.)*

---

## Setup Steps

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Community Server running locally (or a MongoDB Atlas cluster)

### 1. Clone the Repository
```bash
git clone https://github.com/Mcharuni/SakhiSethu.git
cd SakhiSethu
```

### 2. Configure Environment Variables
Create `server/.env` and `client/.env` using the variable names listed above.

### 3. Install Backend Dependencies, Seed Database & Start Server
```bash
cd server
npm install
npm run seed
npm start
```

### 4. Install Frontend Dependencies & Start React App (Second Terminal)
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Test Admin Login

- **Login Page:** `/admin/login`
- **Email:** `admin@sakhisethu.org`
- **Password:** `Admin@123`

*(Created automatically when running `npm run seed` inside `server/`.)*

---

## REST API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | API health status check |
| `POST` | `/api/auth/login` | Public | Authenticate admin and return JWT token |
| `GET` | `/api/auth/me` | Admin (JWT) | Verify active JWT and return admin profile |
| `GET` | `/api/resources` | Public | List resources (`?category=`, `?search=`, `?sort=az\|newest`) |
| `GET` | `/api/resources/:id` | Public | Fetch full details of a single resource |
| `POST` | `/api/resources` | Admin (JWT) | Create a new resource with schema validation |
| `PUT` | `/api/resources/:id` | Admin (JWT) | Update an existing resource |
| `DELETE` | `/api/resources/:id` | Admin (JWT) | Delete a resource permanently |

---

## Application Screenshots

### 1. Home Page (Updated Editorial Hero)
![Home Page](screenshots/01-home-page.jpg)

### 2. Four Pillars of Verified Support (Home Overview)
![Four Pillars of Verified Support](screenshots/01b-four-pillars.jpg)

### 3. National Initiatives for Women (Official Government of India Spotlight)
![National Initiatives for Women](screenshots/01c-national-initiatives.jpg)

### 4. Support & Awareness Directory — All Resources
![All Resources Directory](screenshots/02-resources-all.png)

### 5. Resources List — Women's Rights Category Filter
![Women's Rights Filter](screenshots/03-resources-rights.png)

### 6. Resources List — Government Schemes Category Filter (A–Z Sort)
![Government Schemes Filter](screenshots/04-resources-schemes.png)

### 7. Resources List — 24x7 Helplines Category Filter
![Helplines Filter](screenshots/05-resources-helplines.png)

### 8. Resources List — Support Organizations Category Filter
![Support Organizations Filter](screenshots/06-resources-organizations.jpg)

### 9. Admin Portal Login
![Admin Portal Login](screenshots/07-admin-login.jpg)

### 10. Admin Dashboard (Statistics & Management Table)
![Admin Dashboard](screenshots/08-admin-dashboard.jpg)

---

## API Testing Screenshots (Postman)

All public, protected, authentication, and CRUD REST API endpoints were tested and verified in Postman:

### 1. Live Deployed Render Portal (`GET https://sakhisethu.onrender.com/` — `200 OK`)
![Postman Live Render Check](screenshots/postman/01-live-render-check.png)

### 2. Get All Resources (`GET /api/resources` — `200 OK`)
![Postman Get All Resources](screenshots/postman/02-get-all-resources.png)

### 3. Filter & Search Resources (`GET /api/resources?category=Helpline&search=181` — `200 OK`)
![Postman Filter & Search](screenshots/postman/03-filter-search-resources.png)

### 4. Get Single Resource by ID (`GET /api/resources/:id` — `200 OK`)
![Postman Get Single Resource](screenshots/postman/04-get-single-resource.png)

### 5. Security Test — Add Resource Without Token (`POST /api/resources` — `401 Unauthorized`)
![Postman Unauthorized 401 Test](screenshots/postman/05-add-without-token-401.png)

### 6. Admin Login & JWT Token Generation (`POST /api/auth/login` — `200 OK`)
![Postman Admin Login JWT](screenshots/postman/06-admin-login-jwt.png)

### 7. Verify Admin Bearer Token (`GET /api/auth/me` — `200 OK`)
![Postman Verify Admin Token](screenshots/postman/07-verify-admin-token.png)

### 8. Add New Resource with Admin JWT (`POST /api/resources` — `201 Created`)
![Postman Add Resource 201](screenshots/postman/08-add-resource-201.png)

### 9. Update Resource with Admin JWT (`PUT /api/resources/:id` — `200 OK`)
![Postman Update Resource 200](screenshots/postman/09-update-resource-200.png)

---

## Sample AI Prompts Used & Responsible Fact-Checking Notes

All helpline numbers, legal acts, government schemes, and organization details were verified directly against official Government of India and organization portals before publishing:

1. **Prompt:** *"Generate a MongoDB seed file with verified Indian women's rights, government schemes, 24x7 helplines, and support organizations."*  
   - **What I changed / corrected:** Updated the outdated PMMVY helpline from `14408` to the active MWCD toll-free number `1515`, corrected the broken India Code PWDVA handle from `2021` to `18956`, replaced the closed Central Social Welfare Board (CSWB) with verified active NGOs (**SEWA**, **Majlis Legal Centre**, **SNEHA**), and upgraded NCW links to HTTPS (`https://www.ncw.nic.in` and `https://www.ncwwomenhelpline.in`).
2. **Prompt:** *"Review the Express resource routes and JWT auth middleware for validation, error handling, and security bugs."*  
   - **What I changed / corrected:** Added `mongoose.Types.ObjectId.isValid` checks to return HTTP `400` instead of `500` on malformed IDs, escaped special regex characters in search queries, enforced `decoded.role === 'admin'` in `authMiddleware.js`, and restricted `POST`/`PUT` fields to an explicit allow-list.
3. **Prompt:** *"Design the SakhiSethu React UI using the Plum (#60365F), Dusty Rose (#D9A7B5), Butter Yellow (#F0D77B), and Cream (#FFF8E8) color palette."*  
   - **What I changed / corrected:** Replaced a plain hero text box with a cohesive botanical illustration matching the design mockup, added a `Resources` category dropdown and Quick Exit safety button in the navbar, and replaced browser `window.confirm` dialogs with an accessible React confirmation modal.
4. **Prompt:** *"Write an automated API verification script to test public filtering, JWT protection, schema validation, and admin CRUD endpoints."*  
   - **What I changed / corrected:** Verified all 11 API test cases against the live Express + MongoDB server and ensured temporary test documents are deleted during cleanup so only verified official records remain.

---

## Additional Documentation

See [docs/PROJECT_LIFECYCLE_GUIDE.md](docs/PROJECT_LIFECYCLE_GUIDE.md) for the complete 6-phase project report (Problem Identification, Solution Design, System Architecture, Testing Summary, Free Cloud Deployment Guide, and Presentation Outline).
