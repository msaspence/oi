# `@msaspence/db`

Shared Kysely helpers and migrations for the interview starter.

The default database now owns the survey domain:

- `users`
- `surveys`
- `questions`
- `survey_responses`
- `answers`

## Usage

```ts
import { getDb } from '@msaspence/db'

const rows = await getDb().selectFrom('surveys').selectAll().execute()
```

## Request-scoped transactions

When `requestDbConnection` is registered with Fastify, `getDb()` resolves to a
request-scoped transaction. Outside request handling it falls back to the shared
default connection.

## Seed

Run the latest schema migrations with:

`pnpm nx:agent run db:migrate`
