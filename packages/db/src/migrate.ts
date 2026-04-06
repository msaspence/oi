import { FileMigrationProvider, Migrator } from 'kysely'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { dbs } from './internal.ts'

const migrationsDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../migrations/surveys',
)

export async function migrateDefaultDatabase() {
  const migrator = new Migrator({
    db: dbs.default,
    provider: new FileMigrationProvider({
      fs,
      path,
      migrationFolder: migrationsDirectory,
    }),
  })

  return migrator.migrateToLatest()
}
