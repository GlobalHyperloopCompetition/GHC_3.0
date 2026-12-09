# Migration inventory

## Source

- Repository root: `GHC_3.0`
- Branch: `migration/vite-react-typescript`
- UI: React 18, Vite 8, React Router 7, with Next compatibility imports
- Styling: Tailwind CSS 3 and Chakra UI 2
- Backend: Next.js API routes and NextAuth
- Database: Firebase/Firestore

## Contract inventory

| Contract | Source value |
|---|---|
| Frontend | Vite dev server on port 5173; generated build output at `public/vite/` |
| Backend | Next API routes; NextAuth at `/api/auth/[...nextauth]` |
| Database | Firebase/Firestore |
| Page routes | 23 routes declared in `frontend/src/routes/AppRoutes.tsx` |
| API routes | 7 route files before backend replacement |
| Environment | Firebase settings and Google OAuth credentials |

## Baseline checks

- `npm run typecheck:web` passed
- `npm run build:web` passed
- `npm run build` passed before removing Next.js
- `npm test` passed after adding Vitest route metadata coverage
- Runtime-validation MCP calls timed out; no complete baseline was produced
