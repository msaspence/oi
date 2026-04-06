import fastify from 'fastify'
import { describe, expect, it } from 'vitest'

import { requestAndTraceIdsPlugin } from './requestAndTraceIds.ts'

import '@msaspence/test-tooling'

describe('requestAndTraceIds', () => {
  describe('requestAndTraceIdsPlugin', () => {
    it('generates a UUID request ID for each request', async () => {
      expect.assertions(3)

      const app = fastify({ logger: false })
      await app.register(requestAndTraceIdsPlugin)

      app.get('/test', async (request) => {
        return { requestId: request.requestId }
      })

      const response = await app.inject({ method: 'GET', url: '/test' })
      const body = JSON.parse(response.body)

      // UUID format: 8-4-4-4-12 hex characters
      const uuidRegex =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
      expect(body.requestId).toMatch(uuidRegex)
      expect(response).toHaveStatus(200)
      expect(response.headers['request-id']).toMatch(uuidRegex)
    })

    it('generates different request IDs for different requests', async () => {
      expect.assertions(3)

      const app = fastify({ logger: false })
      await app.register(requestAndTraceIdsPlugin)

      app.get('/test', async (request) => {
        return { requestId: request.requestId }
      })

      const response1 = await app.inject({ method: 'GET', url: '/test' })
      const response2 = await app.inject({ method: 'GET', url: '/test' })

      const body1 = JSON.parse(response1.body)
      const body2 = JSON.parse(response2.body)

      expect(body1.requestId).not.toBe(body2.requestId)
      expect(response1.headers['request-id']).toBe(body1.requestId)
      expect(response2.headers['request-id']).toBe(body2.requestId)
    })

    it('uses the Trace-ID header when provided', async () => {
      expect.assertions(4)

      const app = fastify({ logger: false })
      await app.register(requestAndTraceIdsPlugin)

      const customTraceId = 'custom-trace-id-123'

      app.get('/test', async (request) => {
        return { traceId: request.traceId, requestId: request.requestId }
      })

      const response = await app.inject({
        method: 'GET',
        url: '/test',
        headers: { 'trace-id': customTraceId },
      })

      const body = JSON.parse(response.body)

      expect(body.traceId).toBe(customTraceId)
      expect(response.headers['trace-id']).toBe(customTraceId)
      expect(body.requestId).not.toBe(customTraceId)
      expect(response).toHaveStatus(200)
    })

    it('falls back to request ID when Trace-ID header is not provided', async () => {
      expect.assertions(3)

      const app = fastify({ logger: false })
      await app.register(requestAndTraceIdsPlugin)

      app.get('/test', async (request) => {
        return { traceId: request.traceId, requestId: request.requestId }
      })

      const response = await app.inject({ method: 'GET', url: '/test' })
      const body = JSON.parse(response.body)

      expect(body.traceId).toBe(body.requestId)
      expect(response.headers['trace-id']).toBe(body.requestId)
      expect(response).toHaveStatus(200)
    })

    it('uses request ID when Trace-ID header is not a string', async () => {
      expect.assertions(2)

      const app = fastify({ logger: false })
      await app.register(requestAndTraceIdsPlugin)

      app.get('/test', async (request) => {
        return { traceId: request.traceId, requestId: request.requestId }
      })

      // When Trace-ID header is not a string (e.g., array or undefined), should fall back to request ID
      const response = await app.inject({ method: 'GET', url: '/test' })

      const body = JSON.parse(response.body)

      expect(body.traceId).toBe(body.requestId)
      expect(response).toHaveStatus(200)
    })

    it('adds request ID and trace ID to log context', async () => {
      expect.assertions(3)

      const logs: Array<{ requestId?: string; traceId?: string }> = []
      const app = fastify({
        logger: {
          level: 'info',
          // Capture log messages
          stream: {
            write: (msg: string) => {
              try {
                const parsed = JSON.parse(msg)
                logs.push(parsed)
              } catch {
                // Ignore parse errors
              }
            },
          },
        },
      })
      await app.register(requestAndTraceIdsPlugin)

      const customTraceId = 'log-trace-123'

      app.get('/test', async (request) => {
        request.log.info('Test log message')
        return { success: true }
      })

      await app.inject({
        method: 'GET',
        url: '/test',
        headers: { 'trace-id': customTraceId },
      })

      // Find the log message we created
      const logMessage = logs.find((log) => log.requestId && log.traceId)

      expect(logMessage).toBeDefined()
      expect(logMessage?.requestId).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
      )
      expect(logMessage?.traceId).toBe(customTraceId)
    })
  })
})
