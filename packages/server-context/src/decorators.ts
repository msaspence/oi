import type { FastifyReply } from 'fastify'
import type { ZodType } from 'zod'
import type { z } from 'zod'

export function makeReplyStore<T extends z.infer<Z>, Z extends ZodType>(
  validate?: Z,
): [
  (reply: FastifyReply, value: T) => void,
  (reply: FastifyReply) => T | undefined,
] {
  const store = new WeakMap<FastifyReply, T>()

  function setter(reply: FastifyReply, value: unknown) {
    if (validate) {
      validate.parse(value)
    }
    store.set(reply, value as T)
  }

  function getter(reply: FastifyReply): T | undefined {
    const value = store.get(reply)
    if (isUndefined(value)) {
      return undefined
    }
    if (validate) {
      return validate.parse(value) as T
    }
    return value
  }

  return [setter, getter]
}

function isUndefined<T>(value: T | undefined): value is undefined {
  return value === undefined
}
