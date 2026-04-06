import { requestContext } from '@fastify/request-context'

import { testTransaction } from './testing/transactions.ts'
import { dbs } from './internal.ts'

export { createConnection, dbs, pools } from './internal.ts'

import type { AnyKysely, AnyTransaction, DBMap } from './types.ts'
export type { AnyKysely, AnyTransaction, DBMap, Transaction } from './types.ts'

/**
 * Returns the database instance for the current execution context.
 * When called within a Fastify request context (after the requestDbConnection plugin
 * has been registered), this returns the request-scoped transaction instance.
 * When called outside a request context, this returns the default database instance.
 *
 * @param key - The database key to retrieve (default: 'default')
 * @returns The database instance to use for queries. Either a request-scoped
 *          transaction or the default database instance.
 */
export function getDb<T extends keyof DBMap = 'default'>(
  key?: T,
): AnyKysely<T> | AnyTransaction<T>
export function getDb(key: string): AnyKysely | AnyTransaction
export function getDb(key = 'default'): AnyKysely | AnyTransaction {
  const requestDbs = requestContext.get('dbs')
  const testDbs = testTransaction.dbs as any
  const db = requestDbs?.[key] ?? testDbs[key]

  if (db) return db

  if (process.env.NODE_ENV === 'test') {
    throw new Error(
      `getDb(${key}) failed to find a test transaction. This usually means you forgot to call setupTestDatabase() at the top of your test file, or you are trying to access the database from an unsupported context.`,
    )
  }

  return (dbs as any)[key]
}

export { requestDbConnection } from './fastify.ts'
export * from './indexedHash.ts'
export * from './kysely.ts'
export type { DB } from './types/default.d.ts'
