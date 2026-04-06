import Fastify from 'fastify'
import { describe, expect, it } from 'vitest'

import { resolveCommitSha } from '@msaspence/server-context'

import { registerStatusRoute } from './statusRoute.ts'

function buildServer() {
  const server = Fastify({ logger: false })
  registerStatusRoute(server)
  return server
}

describe('status route includes commitSha', () => {
  it('returns commitSha field', async () => {
    expect.assertions(2)
    const server = buildServer()
    const response = await server.inject({ method: 'GET', url: '/status' })
    const body = response.json() as { commitSha?: string }
    expect(response).toHaveStatus(200)
    expect(body.commitSha).toBe(resolveCommitSha())
  })
})
