import type { FastifyInstance, FastifyRequest } from 'fastify'
import fp from 'fastify-plugin'
import { randomBytes, randomUUID } from 'node:crypto'
import {
  context as otelContext,
  type Context as OtelContext,
  trace,
  TraceFlags,
} from '@opentelemetry/api'

// Extend FastifyRequest to include request ID and trace ID
declare module 'fastify' {
  interface FastifyRequest {
    requestId: string
    traceId: string
  }
}

declare module '@fastify/request-context' {
  interface RequestContextData {
    traceId?: string
    otelParentContext?: OtelContext
  }
}

/**
 * Plugin to generate UUID-based request IDs and extract/generate trace IDs.
 *
 * This plugin:
 * - Generates a unique UUID for each request as the request ID
 * - Extracts the trace ID from the incoming 'Trace-ID' header, or uses the request ID as fallback
 * - Adds both IDs to the request object for use in logging and error tracking
 * - Returns both IDs in response headers ('Request-ID' and 'Trace-ID')
 * - Integrates with Fastify's logger to include both IDs in log entries
 */
async function registerRequestAndTraceIds(fastify: FastifyInstance) {
  // Configure Fastify to generate UUID-based request IDs
  fastify.addHook('onRequest', async (request: FastifyRequest) => {
    // Generate a UUID for the request ID
    const requestId = randomUUID()
    request.requestId = requestId

    // Extract trace ID from header or create a fresh OTel-compatible trace ID.
    const traceIdHeader = request.headers['trace-id']
    const traceId =
      typeof traceIdHeader === 'string' && isValidTraceId(traceIdHeader)
        ? traceIdHeader
        : generateTraceId()
    request.traceId = traceId
    request.requestContext.set('traceId', traceId)
    request.requestContext.set('otelParentContext', createParentTraceContext(traceId))

    // Add both IDs to the logger context
    request.log = request.log.child({ requestId, traceId })
  })

  // Add response headers for request ID and trace ID
  fastify.addHook('onSend', async (request, reply) => {
    reply.header('Request-ID', request.requestId)
    reply.header('Trace-ID', request.traceId)
  })
}

// Export as a Fastify plugin
export const requestAndTraceIdsPlugin = fp(registerRequestAndTraceIds, {
  name: 'request-and-trace-ids',
})

// Export the registration function for direct use
export { registerRequestAndTraceIds }

function generateTraceId() {
  return randomBytes(16).toString('hex')
}

function generateSpanId() {
  return randomBytes(8).toString('hex')
}

function isValidTraceId(value: string) {
  return /^[0-9a-f]{32}$/i.test(value) && !/^0{32}$/i.test(value)
}

function createParentTraceContext(traceId: string) {
  const spanContext = {
    traceId,
    spanId: generateSpanId(),
    traceFlags: TraceFlags.SAMPLED,
    isRemote: true,
  }

  return trace.setSpan(otelContext.active(), trace.wrapSpanContext(spanContext))
}
