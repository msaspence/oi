import type { ControlledTransaction, Kysely } from 'kysely'

import type { DB as DefaultDB } from './types/default.ts'

export interface DBMap {
  default: DefaultDB
}

export type AnyTransaction<T extends keyof DBMap = keyof DBMap> =
  ControlledTransaction<DBMap[T], string[]>
export type AnyKysely<T extends keyof DBMap = keyof DBMap> = Kysely<DBMap[T]>

export type Transaction<T extends keyof DBMap = keyof DBMap> = AnyTransaction<T>
