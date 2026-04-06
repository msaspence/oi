import { RPCHandler } from '@orpc/server/fastify'
import type { FastifyInstance } from 'fastify'

import { requestDbConnection } from '@msaspence/db'
import { registerMiddleware } from '@msaspence/server-context'

import { prefix } from './prefix.ts'
import { router } from './router.ts'

const handler = new RPCHandler(router)

export async function registerApi(fastify: FastifyInstance) {
  registerMiddleware(fastify, { package: '@msaspence/api' })
  await fastify.register(requestDbConnection)

  fastify.addContentTypeParser('*', (_request, _payload, done) => {
    done(null, undefined)
  })

  fastify.all(`${prefix}/*`, async (request, reply) => {
    const { matched } = await handler.handle(request, reply, {
      prefix,
      context: { fastifyRequest: request },
    })

    if (!matched) {
      reply.status(404).send('Not found')
    }
  })
}
