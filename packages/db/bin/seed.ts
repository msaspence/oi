import { pools } from '../src/internal.ts'
import { migrateDefaultDatabase } from '../src/migrate.ts'

async function seed() {
  const { error } = await migrateDefaultDatabase()

  if (error) {
    throw error
  }
}

seed()
  .then(async () => {
    await Promise.all(Object.values(pools).map((pool) => pool.end()))
  })
  .catch(async (error) => {
    console.error(error)
    await Promise.all(Object.values(pools).map((pool) => pool.end()))
    process.exit(1)
  })
