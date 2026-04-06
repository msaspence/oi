import fastifyRequestContext from '@fastify/request-context'
import fastify from 'fastify'
import { describe, expect, it } from 'vitest'

import { requestDbConnection } from './fastify.ts'
import { getDb } from './index.ts'

describe('getDb integration', () => {
  it('returns db instance when called outside request context', () => {
    expect.assertions(1)

    const result = getDb()
    expect(result).toBeDefined()
  })

  it('can be called from nested functions', async () => {
    expect.assertions(1)

    // Simulate a nested service function that uses getDb
    function nestedServiceFunction() {
      return getDb()
    }

    const result = nestedServiceFunction()
    expect(result).toBeDefined()
  })

  it('maintains context through async operations', async () => {
    expect.assertions(2)

    const dbBefore = getDb()

    // Simulate some async work
    await new Promise((resolve) => setTimeout(resolve, 10))

    const dbAfter = getDb()

    // When called outside request context, should return the same default instance
    expect(dbBefore).toBe(dbAfter)
    expect(dbBefore).toBeDefined()
  })

  it('isolates transactions between concurrent requests', async () => {
    expect.assertions(6)

    const app = fastify({ logger: false })
    await app.register(fastifyRequestContext)
    await app.register(requestDbConnection)

    // Track db instances to verify each request gets a different one
    const dbInstances: unknown[] = []

    app.get('/test-concurrent', async () => {
      const db = getDb()

      // Capture the db instance for later comparison
      dbInstances.push(db)

      await new Promise((resolve) => setTimeout(resolve, 50))
      expect(getDb()).toBe(db)

      return { success: true }
    })

    // Make two concurrent requests
    const [response1, response2] = await Promise.all([
      app.inject({ method: 'GET', url: '/test-concurrent' }),
      app.inject({ method: 'GET', url: '/test-concurrent' }),
    ])

    // Both requests should succeed
    expect(response1).toHaveStatus(200)
    expect(response2).toHaveStatus(200)

    // Each request should have gotten a different db instance
    // This proves transaction isolation via AsyncLocalStorage
    expect(dbInstances).toHaveLength(2)
    expect(dbInstances[0]).not.toBe(dbInstances[1])
  })
})
