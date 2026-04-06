import { requestContext } from '@fastify/request-context'
import type {
  FastifyError,
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
} from 'fastify'
import fp from 'fastify-plugin'

import { getConfig } from '@msaspence/config'

export type RequestErrorReporter = {
  error: (error: Error, customData?: Record<string, unknown>) => void
  warning: (message: string, customData?: Record<string, unknown>) => void
  info: (message: string, customData?: Record<string, unknown>) => void
}

declare module 'fastify' {
  interface FastifyRequest {
    errorReporter: RequestErrorReporter
  }
}

declare module '@fastify/request-context' {
  interface RequestContextData {
    errorReporter?: RequestErrorReporter
  }
}

const respondWithErrorDetails = getConfig(
  '@msaspence/server-context.respondWithErrorDetails',
  'boolean',
)

const noopReporter: RequestErrorReporter = {
  error: () => {},
  warning: () => {},
  info: () => {},
}

export function getErrorReporter(): RequestErrorReporter {
  try {
    return requestContext.get('errorReporter') ?? noopReporter
  } catch {
    return noopReporter
  }
}

interface ErrorTrackingOptions {
  package?: string
}

async function registerErrorTracking(
  fastify: FastifyInstance,
  _options: ErrorTrackingOptions = {},
) {
  fastify.log.info(
    'Better Stack logging active via stdout/collector; using Fastify error logging',
  )

  fastify.addHook('preHandler', async (request: FastifyRequest) => {
    request.errorReporter = noopReporter
    request.requestContext.set('errorReporter', noopReporter)
  })

  fastify.setErrorHandler(
    async (
      error: FastifyError,
      request: FastifyRequest,
      reply: FastifyReply,
    ) => {
      request.requestContext.get('errorReporter')?.error(error)
      request.log.error(error)

      const statusCode = error.statusCode || 500
      const message =
        statusCode >= 500 ? 'Internal Server Error' : error.message

      if (!reply.sent) {
        await reply
          .status(statusCode)
          .send({
            statusCode,
            ...(respondWithErrorDetails
              ? { error: message, stack: error.stack?.split('\n') }
              : {}),
          })
      }
    },
  )
}

export const errorTrackingPlugin = fp(registerErrorTracking, {
  name: 'error-tracking',
})

export { registerErrorTracking }

export function createRequestErrorReporter(_request: FastifyRequest) {
  return noopReporter
}
