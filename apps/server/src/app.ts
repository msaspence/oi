import type { FastifyInstance } from 'fastify'

import { registerApi } from '@msaspence/api'

export async function registerControllers(fastify: FastifyInstance) {
  await fastify.register(registerApi)
}
