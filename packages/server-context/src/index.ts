import fastifyCookie from '@fastify/cookie'
import cors from '@fastify/cors'
import fastifyRequestContext from '@fastify/request-context'
import sensible from '@fastify/sensible'
import type { FastifyInstance } from 'fastify'

import { getConfig } from '@msaspence/config'

import { errorTrackingPlugin } from './errorTracking.ts'
import { requestAndTraceIdsPlugin } from './requestAndTraceIds.ts'

export { errorTrackingPlugin } from './errorTracking.ts'
export * from './errorTracking.ts'
export { requestAndTraceIdsPlugin } from './requestAndTraceIds.ts'
export * from './requestAndTraceIds.ts'
export { resolveCommitSha } from './resolveCommitSha.ts'
export * from './session.ts'
interface MiddlewareOptions {
  package?: string
}

export function registerMiddleware(
  server: FastifyInstance,
  options: MiddlewareOptions = {},
) {
  server.register(fastifyRequestContext)
  // Register request and trace IDs first so they're available for all other middleware
  server.register(requestAndTraceIdsPlugin)

  server.register(sensible)
  server.register(fastifyCookie, {
    secret: getConfig('@msaspence/server-context.cookie.secret', 'string'),
    parseOptions: {},
  })

  // Register error tracking - this should be one of the last middleware to catch all errors
  server.register(errorTrackingPlugin, { package: options.package })
}

export function registerCors(server: FastifyInstance) {
  const configuredOriginPattern = new RegExp(
    getConfig('@msaspence/server-context.cors.origin', 'string'),
  )
  const allowLocalOrigin = (origin: string) =>
    /^https?:\/\/(localhost|(?:.+\.)?lvh\.me)(:\d+)?$/i.test(origin)

  server.register(cors, {
    credentials: true,
    origin: (origin, callback) => {
      // Allow same-origin/non-browser callers without CORS origin headers.
      if (!origin) {
        callback(null, true)
        return
      }

      if (configuredOriginPattern.test(origin)) {
        callback(null, true)
        return
      }

      // Local preview/build workflows can run under different NODE_ENV values.
      if (allowLocalOrigin(origin)) {
        callback(null, true)
        return
      }

      callback(null, false)
    },
  })
}
