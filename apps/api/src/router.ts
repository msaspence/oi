import { os } from '@orpc/server'
import { createHash } from 'node:crypto'
import z from 'zod'

import { getDb } from '@msaspence/db'

export const messageSchema = z.object({ id: z.string(), message: z.string() })
export type Message = z.infer<typeof messageSchema>

export const listMessages = os
  .output(z.array(messageSchema))
  .handler(async () => {
    const rows = await getDb()
      .selectFrom('messages')
      .select('message')
      .orderBy('message')
      .execute()

    return rows.map(toMessageRecord)
  })

export const getMessageById = os
  .input(z.object({ id: z.string() }))
  .output(messageSchema.nullable())
  .handler(async ({ input }) => {
    const rows = await getDb()
      .selectFrom('messages')
      .select('message')
      .orderBy('message')
      .execute()

    return (
      rows.map(toMessageRecord).find((message) => message.id === input.id) ??
      null
    )
  })

export const router = {
  messages: { getById: getMessageById, list: listMessages },
}

export type Router = typeof router

function toMessageRecord(row: { message: string }): Message {
  return {
    id: createHash('sha1').update(row.message).digest('hex').slice(0, 12),
    message: row.message,
  }
}
