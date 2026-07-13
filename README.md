# Sharma Associates — Frontend

React (Vite) public site + admin dashboard, wired to the `sharma-associates-backend` API.

## Setup

```bash
npm install
cp .env.example .env
# edit .env if your backend isn't on http://localhost:5000
npm run dev
```

Visit `http://localhost:5173`. Admin dashboard: `http://localhost:5173/admin/login`
(use the admin account created via `npm run seed:admin` in the backend).

## Re-theming the whole site

Every color on the site is a CSS variable defined in **one place**:
`src/styles/theme.css`. Change a value there (e.g. `--color-bronze`) and it
updates everywhere — buttons, links, badges, everything.

## Folder structure

```
src/
├── api/            # one file per backend resource (axios calls)
├── components/
│   ├── layout/     # Navbar, Footer, PublicLayout, AdminLayout
│   ├── ui/          # Button, SpecLabel, SectionHeading, Loader, EmptyState, AnimatedSection
│   ├── public/      # Hero, ProjectCard, ServiceCard, TestimonialCard, ContactForm, etc.
│   └── admin/       # ImageUploader and other admin-only building blocks
├── pages/
│   ├── public/      # Home, About, Services, Projects, ProjectDetail, Contact, NotFound
│   └── admin/       # Login, Dashboard, Manage*, Enquiries
├── context/         # AuthContext (JWT session)
├── routes/          # ProtectedRoute (guards /admin/*)
├── hooks/           # useSmoothScroll (Lenis), useCountUp
├── data/            # placeholder image URLs — swap for real project photos
├── utils/           # constants.js — company info + enums mirrored from backend
└── styles/          # theme.css — the single source of truth for the palette
```

## Routes

Public: `/`, `/about`, `/services`, `/projects`, `/projects/:slug`, `/contact`
Admin: `/admin/login`, `/admin`, `/admin/projects`, `/admin/services`,
`/admin/testimonials`, `/admin/team`, `/admin/enquiries`

## Notes

- Public pages fall back to real Sharma Associates content (from the company
  profile) if the backend has no data yet for a given resource — so the site
  never looks empty during setup.
- All images are placeholders (picsum.photos) until you upload real photos
  through the admin dashboard (Projects / Team / Testimonials) — uploads go
  straight to Cloudinary via the backend's `/api/upload` endpoint.
