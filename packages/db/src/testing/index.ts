import { afterEach, beforeEach } from 'vitest'

import {
  beginTestTransaction,
  rollbackTestTransaction,
} from './transactions.ts'

export { mockDbExecute } from './mockDbExecute.ts'
export {
  debugTestTransaction,
  testTransaction,
  truncateDatabase,
} from './transactions.ts'

export function setupTestDatabase() {
  beforeEach(async () => {
    await beginTestTransaction()
  })

  afterEach(async () => {
    await rollbackTestTransaction()
  })
}
