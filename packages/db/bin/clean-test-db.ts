import { dbs, getDatabaseConfig } from '../src/internal.ts'
import { truncateDatabase } from '../src/testing/transactions.ts'
;(async () => {
  console.log('Cleaning test databases...')
  for (const key of Object.keys(dbs)) {
    const dbName = getDatabaseConfig(key, 'database', 'string')
    console.log(`Truncating database: ${dbName} (key: ${key})...`)
    try {
      await truncateDatabase(key)
    } catch (e) {
      console.error(`Failed to truncate ${key} (${dbName}):`, e)
      process.exit(1)
    }
  }
  console.log('Done.')
  process.exit(0)
})()
