# Webapp Interview Starter

Generic Nx monorepo starter for code test interviews.

It keeps the existing stack in place:

- Nx
- React
- Vite
- Panda CSS
- Kysely
- oRPC
- Fastify

The app is intentionally small:

- `webapp` renders a suspense-driven list of messages
- `api` exposes `messages.list` through oRPC
- `db` owns the survey schema through Kysely migrations

Useful commands:

- `pnpm nx:agent run db:migrate`
- `pnpm nx:agent run server:serve`
- `pnpm nx:agent run webapp:serve`

Local setup:

1. Ensure local Postgres is running and the configured database exists.
2. Run the database migrations with `pnpm nx:agent run db:migrate`.
3. Start the API with `pnpm nx:agent run server:serve`.
4. Start the frontend with `pnpm nx:agent run webapp:serve`.
