# Global Hyperloop Competition (GHC) 3.0 website

The website for the Global Hyperloop Competition at IIT Madras (https://ghciitm.com).

- **Frontend:** React 18, TypeScript and Vite, with React Router for routing. Styling uses Chakra UI and Tailwind CSS together, plus a few plain `.css` files.
- **API:** Node.js and Express (`server/`). It handles Google sign-in through an HTTP-only session cookie.
- **Data:** Firebase Firestore and Storage.

## Getting started

```bash
npm install
npm run dev        # frontend at http://localhost:5173
npm run dev:api    # API at http://127.0.0.1:3001 (Vite proxies /api to it)
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server for the frontend |
| `npm run dev:api` | Express API with watch mode |
| `npm run build` | Production build into `dist/` (including everything in `public/`), plus one static HTML file per route with its SEO tags |
| `npm start` | Preview the production build |
| `npm run start:api` | Run the API |
| `npm run typecheck:web` | Type-check the frontend |
| `npm run build:server` | Type-check the API |
| `npm test` | Run the tests (Vitest) |
| `npm run lint` | Run ESLint |

## Project structure

```text
├── frontend/
│   ├── index.html              # HTML shell with default SEO and social-sharing tags
│   ├── vite.config.mts         # aliases, env mapping, /api proxy, build output
│   ├── scripts/                # post-build: writes an HTML file per route
│   └── src/
│       ├── main.tsx            # entry point: providers, router, global CSS
│       ├── app/
│       │   ├── providers/      # Chakra, React Query and session providers
│       │   └── routes/         # route table, per-route <head> metadata
│       ├── pages/              # one component per route, grouped by area
│       ├── components/
│       │   ├── layout/         # Navbar, Footer, SiteMain, Loading
│       │   ├── ui/             # reusable visual-effect components
│       │   └── sections/       # page sections, grouped by page (home, about, events)
│       ├── constants/          # editable content: dates, document links, people, logos
│       ├── hooks/              # React hooks (useGetTeam)
│       ├── services/           # API calls and the React Query client
│       ├── lib/                # small helpers and the Firebase client import
│       ├── theme/              # Chakra UI theme
│       ├── styles/             # global CSS (Tailwind layers, CSS variables, fonts)
│       └── compat/             # stand-ins for next/link, next/image,
│                               # next/navigation and next-auth/react (see below)
├── server/                     # Express API (auth and the /api/* routes)
├── firebase/config.ts          # Firebase client, shared by the frontend and the server
├── public/                     # static assets, served from the site root (/logo.webp etc.)
└── tailwind.config.ts, postcss.config.mjs, components.json
```

### Conventions

- **Imports:** `@/` points to `frontend/src`. Use `@/…` for imports that leave the current folder, and `./…` for files in the same folder.
- **Adding a page:**
  1. Create the component in `src/pages/<area>/`.
  2. Register it in `src/app/routes/AppRoutes.tsx`.
  3. Add its title and description to `src/app/routes/route-metadata.json`.
- **Content updates:** deadlines, Google Drive links, advisors, organisers and supporter logos live in `src/constants/`.
- **Next.js-style imports:** the app was migrated from Next.js, so some files still import `next/link`, `next/image`, `next/navigation` or `next-auth/react`. Vite redirects these to the small stand-ins in `src/compat/`.

## Environment variables

Copy `frontend/.env.example` and fill it in. The existing `NEXT_PUBLIC_*` names still work, and Vite reads them from `.env` in the repository root.

**Frontend** (these become part of the browser bundle, so never put secrets here):
- `VITE_FIREBASE_*` or `NEXT_PUBLIC_*`: Firebase web config.
- `VITE_API_URL` or `NEXT_PUBLIC_API_URL`: base URL for email/password login.
- `VITE_API_PROXY_TARGET`: where the dev server sends `/api`.

**API server:**
- `GOOGLE_ID`, `GOOGLE_SECRET`, `GOOGLE_CALLBACK_URL`: Google OAuth credentials.
- `NEXTAUTH_SECRET`: the session signing secret.
- `WEB_ORIGIN`: the allowed CORS origin.
- `PORT`: the port to listen on.
- The Firebase `NEXT_PUBLIC_*` variables.

The API does not load `.env` itself. Set these variables in the shell or on the host before starting it.

## Deployment (Vercel)

`vercel.json` sets the Vite preset, `npm run build` and the `dist` output folder, so the Vercel dashboard needs no overrides. Real files (assets, `public/` images and the per-route HTML pages) are served first. Any other URL falls back to `index.html`, so the app shows its 404 page. `/api/*` is excluded from that fallback.

Add the frontend environment variables in Vercel's project settings. The Express API (`server/`) is **not** deployed by Vercel and needs its own host. Login, signup, contact, newsletter and submissions depend on it.
