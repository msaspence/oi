import { pools } from '../src/internal.ts'
import { migrateDefaultDatabase } from '../src/migrate.ts'

;(async () => {
  const { error, results } = await migrateDefaultDatabase()

  results?.forEach((result) => {
    console.log(
      `[db:migrate] ${result.status.toUpperCase()}: ${result.migrationName}`,
    )
  })

  if (error) {
    console.error('[db:migrate] Migration failed:', error)
    process.exitCode = 1
  }

  await Promise.all(Object.values(pools).map((pool) => pool.end()))
})().catch(async (error) => {
  console.error('[db:migrate] Unexpected failure:', error)
  await Promise.all(Object.values(pools).map((pool) => pool.end()))
  process.exit(1)
})
