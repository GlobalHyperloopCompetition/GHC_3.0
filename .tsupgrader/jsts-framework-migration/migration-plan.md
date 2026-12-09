# Migration plan

## Target

- Frontend: React + Vite + TypeScript + Tailwind CSS
- Backend: Node.js + Express + TypeScript
- Database: preserve Firebase/Firestore
- Auth: Node-compatible Google OAuth and signed HTTP-only sessions

## Work items

1. Establish baseline runtime validation. `status: direct build/type/test checks passed; MCP runner timed out`
2. Create a Node/Express API package. `status: complete`
3. Preserve Firebase/Firestore initialization and migrate route contracts. `status: complete`
4. Replace NextAuth session behavior with Node session/auth integration. `status: complete`
5. Remove Next.js API, layout, and package dependencies. `status: complete`
6. Migrate public UI components from Chakra to Tailwind. `status: blocked by visual-preservation scope; Chakra remains`
7. Consolidate route metadata and assets under Vite. `status: complete`
8. Run target builds, API probes, and route smoke checks. `status: complete`
