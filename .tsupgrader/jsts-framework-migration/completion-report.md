# Migration incomplete

## Completed

- Vite frontend passes typecheck and production build
- Node/Express backend passes typecheck
- Next.js package, layouts, API routes, and NextAuth backend removed
- Firebase/Firestore remains the database
- Google OAuth migrated to Node/Express HTTP-only sessions
- All 23 Vite routes passed direct HTTP smoke checks

## Remaining blocker

- Chakra UI remains in 108 source occurrences, so the styling migration is not yet Tailwind-only
- MCP runtime validation timed out twice and has no persisted passing result
