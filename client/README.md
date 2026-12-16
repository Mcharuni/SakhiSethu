# SakhiSethu Frontend (`client`)

React 19 + Vite frontend for the **SakhiSethu — Women Support & Awareness Portal** (*“Yatra naryantu pujyante ramante tatra devata”*).

> For the full project overview, embedded portal screenshots, REST API documentation, environment variable names, AI fact-checking log, and Render deployment guide, see the **[Main Project README.md](../README.md)**.

## Pages & Routes

| Route | Component | Access | Purpose |
| --- | --- | --- | --- |
| `/` | `Home.jsx` | Public | Hero banner, 4 category cards with live counts, 24x7 quick helplines, featured resources |
| `/resources` | `ResourcesList.jsx` | Public | Filter by category/saved bookmarks, live search, sort (`Newest` / `A–Z`), copy phone |
| `/resources/:id` | `ResourceDetails.jsx` | Public | Full details, click-to-call, copy number, official website link, print guide, related items |
| `/admin/login` | `AdminLogin.jsx` | Public | Administrator JWT sign-in form with password visibility toggle |
| `/admin/dashboard` | `AdminDashboard.jsx` | Protected (JWT) | Live category statistics, searchable table, View / Edit / Delete modal |
| `/admin/add` | `ResourceForm.jsx` | Protected (JWT) | Add new verified resource with client + server validation |
| `/admin/edit/:id` | `ResourceForm.jsx` | Protected (JWT) | Edit existing verified resource |
| `*` | `NotFound.jsx` | Public | Graceful 404 fallback page |

## UI/UX Theme Palette
- **Plum:** `#60365F`
- **Dark Plum:** `#392D3B`
- **Dusty Rose:** `#D9A7B5`
- **Butter Yellow:** `#F0D77B`
- **Cream:** `#FFF8E8`

## Scripts
```bash
npm install     # Install frontend dependencies
npm run dev     # Start local Vite dev server (http://localhost:5173)
npm run build   # Build production static bundle into dist/
npm run lint    # Run Oxlint static analysis
```
