# MCPHub
Discover. Connect. Control. An open-source MCP marketplace built with TanStack Start, React, TypeScript, Tailwind CSS, Lovable Cloud and Lucide icons.

## Setup
```sh
bun install
bun run dev
bun run test
```

## Environment variables
- `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID`: public browser connection values.
- `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`: public server connection values supplied by the platform.
Never place service-role keys or private credentials in frontend code.

## Database
Migrations live in `drizzle/migrations/`, with row-level security for every table. Demo entries are labeled unverified. Grant administrator access only by adding an `admin` row to `user_roles` from the backend.

## MCP execution boundary
See `src/lib/mcp-integration/README.md`. The web app never executes submitted servers.
