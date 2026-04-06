import { defineConfig } from 'kysely-ctl'

import { dbs } from './src/internal.ts'

const dbKey = process.env.DB_KEY || 'default'

import { z } from 'zod'

const key = z
  .enum(Object.keys(dbs) as [keyof typeof dbs, ...Array<keyof typeof dbs>])
  .parse(dbKey)

export default defineConfig({
  kysely: dbs[key],
  migrations: { migrationFolder: 'migrations/surveys' },
})
