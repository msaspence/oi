import { sql } from 'kysely'

import { dbs as internalDbs } from '../internal.ts'
import type { AnyTransaction, DBMap } from '../types.ts'

interface TestTransactionStore {
  dbs: Partial<{ [K in keyof DBMap]: AnyTransaction<K> }>
  committed: boolean
}

// Module-level global store for the current test worker.
// Vitest runs tests sequentially within a worker, so this is safe and robust.
let activeStore: TestTransactionStore | null = null

export const testTransaction = {
  get dbs() {
    return activeStore?.dbs ?? {}
  },
  get committed() {
    return activeStore?.committed ?? false
  },
  set committed(value: boolean) {
    if (activeStore) {
      activeStore.committed = value
    }
  },
  get db() {
    return this.dbs.default
  },
  set db(value: AnyTransaction<'default'> | undefined) {
    if (activeStore) {
      activeStore.dbs.default = value
    }
  },
}

export async function beginTestTransaction() {
  // Ensure any previous transaction is cleaned up
  if (activeStore) {
    await rollbackTestTransaction()
  }

  const dbs: Partial<{ [K in keyof DBMap]: AnyTransaction<K> }> = {}
  await Promise.all(
    Object.entries(internalDbs).map(async ([key, db]) => {
      const trx = await db.startTransaction().execute()
      ;(dbs as any)[key] = trx
    }),
  )

  activeStore = { dbs, committed: false }
}

export async function rollbackTestTransaction() {
  if (!activeStore || activeStore.committed) {
    activeStore = null
    return
  }

  const store = activeStore
  activeStore = null // Clear immediately to prevent reuse during rollback

  await Promise.all(
    Object.keys(store.dbs).map(async (key) => {
      const trx = (store.dbs as any)[key] as AnyTransaction | undefined
      if (trx) {
        try {
          await trx.rollback().execute()
        } catch (e: any) {
          if (!e.message.includes('already rolled back')) {
            console.error(`[TRANSACTIONS] Rollback failed for ${key}:`, e)
          }
        }
      }
    }),
  )
}

export async function debugTestTransaction() {
  if (!activeStore || activeStore.committed) return

  activeStore.committed = true
  const store = activeStore

  await Promise.all(
    Object.keys(store.dbs).map(async (key) => {
      const trx = (store.dbs as any)[key] as AnyTransaction | undefined
      if (trx) {
        try {
          await trx.commit().execute()
        } catch (e: any) {
          if (!e.message.includes('already committed')) {
            console.error(`[TRANSACTIONS] Commit failed for ${key}:`, e)
          }
        }
        delete (store.dbs as any)[key]
      }
    }),
  )
  store.committed = false
}

export async function truncateDatabase(key = 'default') {
  // Use either the test transaction or the base DB
  const dbToCheck =
    activeStore?.dbs?.[key as keyof DBMap] ?? (internalDbs as any)[key]

  if (!dbToCheck) {
    throw new Error(`Database ${key} not found`)
  }

  await sql`
  DO $$
  DECLARE
    rec RECORD;
  BEGIN
    -- Loop over all tables in the 'public' schema
    FOR rec IN
      SELECT table_schema, table_name
        FROM information_schema.tables
       WHERE table_schema = 'public'
         AND table_type = 'BASE TABLE'
    LOOP
      -- TRUNCATE with CASCADE to handle foreign-key dependencies
      EXECUTE format('TRUNCATE TABLE %I.%I CASCADE',
                     rec.table_schema,
                     rec.table_name);
    END LOOP;
  END
  $$;
  `.execute(dbToCheck)
}
