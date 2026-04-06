import fastifyRequestContext from '@fastify/request-context'
import type { FastifyInstance } from 'fastify'

import {
  errorTrackingPlugin,
  resolveCommitSha,
} from '@msaspence/server-context'

export type CommitShaResolver = () => string

const commitSha = resolveCommitSha()

export function registerStatusRoute(server: FastifyInstance) {
  server.register(fastifyRequestContext)
  server.register(errorTrackingPlugin, { package: '@msaspence/server' })
  server.get('/status', async () => {
    return { status: 'ok', commitSha }
  })
}
