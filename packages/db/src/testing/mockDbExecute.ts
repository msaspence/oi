import { vi } from 'vitest'

import { testTransaction } from './transactions.ts'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mockDbExecute(returnValue: any) {
  if (testTransaction.db) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const createQueryProxy = (): any => {
      return new Proxy(
        {},
        {
          get(target, prop) {
            if (prop === 'execute' || prop === 'executeTakeFirst') {
              return () => Promise.resolve(returnValue)
            }
            // For any other property, return a function that returns the proxy itself
            return () => createQueryProxy()
          },
        },
      )
    }

    const dbMethods = getAllMethods(testTransaction.db)

    dbMethods.forEach((method) => {
      vi.spyOn(testTransaction.db, method as never).mockReturnValue(
        createQueryProxy(),
      )
    })
  }
}

// Get all methods from the entire prototype chain
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getAllMethods(obj: any): string[] {
  const methods = new Set<string>()
  let current = obj

  while (current && current !== Object.prototype) {
    Object.getOwnPropertyNames(current).forEach((name) => {
      if (name !== 'constructor' && typeof obj[name] === 'function') {
        methods.add(name)
      }
    })
    current = Object.getPrototypeOf(current)
  }

  return Array.from(methods)
}
