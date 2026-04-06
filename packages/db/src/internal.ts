import { CamelCasePlugin, Kysely, PostgresDialect } from 'kysely'
import pg from 'pg'
import { z } from 'zod'

import { getConfig, hasConfig } from '@msaspence/config'

import type { DB as DefaultDB } from './types/default.ts'

pg.types.setTypeParser(pg.types.builtins.INT8, (value: string) =>
  parseInt(value),
)

export function getDatabaseConfig<T extends 'string' | 'number' | z.ZodType>(
  dbKey: string,
  configKey: string,
  type: T,
) {
  const specificKey = `database.databases.${dbKey}.${configKey}`
  if (hasConfig(specificKey)) return getConfig(specificKey, type)
  return getConfig(`database.${configKey}`, type)
}

export function createConnection<T>(dbKey: string) {
  const hasConnectionString =
    hasConfig(`database.databases.${dbKey}.connectionString`) ||
    hasConfig(`database.connectionString`)
  const connectionString =
    hasConnectionString &&
    getDatabaseConfig(dbKey, 'connectionString', 'string')
  const connectionDetails = connectionString
    ? { connectionString }
    : {
        database: getDatabaseConfig(dbKey, 'database', 'string'),
        host: getDatabaseConfig(dbKey, 'host', 'string'),
        password: getDatabaseConfig(
          dbKey,
          'password',
          z.optional(z.string().default('')),
        ),
        user: getDatabaseConfig(dbKey, 'user', 'string'),
        port: getDatabaseConfig(dbKey, 'port', 'number'),
      }
  const pool = new pg.Pool({
    ...connectionDetails,
    max: 10,
    ssl: getDatabaseConfig(
      dbKey,
      'ssl',
      z.union([z.object({ rejectUnauthorized: z.boolean() }), z.boolean()]),
    ) as boolean | { rejectUnauthorized: boolean },
    connectionTimeoutMillis: getDatabaseConfig(
      dbKey,
      'connectionTimeoutMs',
      'number',
    ) as number,
    idleTimeoutMillis: getDatabaseConfig(
      dbKey,
      'idleTimeoutMs',
      'number',
    ) as number,
    query_timeout: getDatabaseConfig(
      dbKey,
      'queryTimeoutMs',
      'number',
    ) as number,
  })

  const dialect = new PostgresDialect({ pool })
  const db = new Kysely<T>({ dialect, plugins: [new CamelCasePlugin()] })

  return { pool, db }
}

const defaultConnection = createConnection<DefaultDB>('default')

export const pools = {
  default: defaultConnection.pool,
}

// Internal db instances - used within the package only
export const dbs = {
  default: defaultConnection.db,
}
