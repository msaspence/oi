import type { Kysely as OrigKysely } from 'kysely'

import type { DB } from './types/default.d.ts'

export type Kysely = OrigKysely<DB>
