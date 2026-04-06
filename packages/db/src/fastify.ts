import { type FastifyPluginAsync, type FastifyRequest } from 'fastify'
import fp from 'fastify-plugin'
import { randomUUID } from 'node:crypto'

import { hasProperty } from '@msaspence/types'

import { testTransaction } from './testing/transactions.ts'
import { type AnyTransaction, dbs } from './index.ts'

declare module 'fastify' {
  interface FastifyRequest {
    dbs: Record<string, AnyTransaction>
    savepointName?: string
  }
}

declare module '@fastify/request-context' {
  interface RequestContextData {
    dbs?: Record<string, AnyTransaction>
    savepoint?: string
  }
}

export const requestDbConnection: FastifyPluginAsync = fp(async (fastify) => {
  const requestConnections = new WeakMap<
    FastifyRequest,
    { transactions: Record<string, AnyTransaction>; savepointName: string }
  >()

  fastify.addHook('onRequest', async (request) => {
    const transactions: Record<string, AnyTransaction> = {}

    await Promise.all(
      Object.entries(dbs).map(async ([key, db]) => {
        const testTrx = (testTransaction.dbs as any)[key]
        transactions[key] = (testTrx ??
          (await db.startTransaction().execute())) as AnyTransaction
      }),
    )

    const savepointName = `request_${(
      (request &&
      hasProperty(request, 'requestId') &&
      typeof request.requestId === 'string'
        ? request.requestId
        : undefined) ?? randomUUID()
    ).replace(/[^a-zA-Z0-9_]/g, '_')}`

    await Promise.all(
      Object.values(transactions).map((trx) =>
        trx.savepoint(savepointName).execute(),
      ),
    )

    requestConnections.set(request, { transactions, savepointName })
    request.dbs = transactions
    request.requestContext.set('dbs', transactions)
  })

  fastify.addHook('onResponse', async (request) => {
    const connectionInfo = requestConnections.get(request)
    if (
      connectionInfo &&
      connectionInfo.savepointName &&
      connectionInfo.transactions
    ) {
      try {
        await Promise.all(
          Object.values(connectionInfo.transactions).map((trx) =>
            trx.releaseSavepoint(connectionInfo.savepointName).execute(),
          ),
        )

        // Only commit if we are not in a test transaction
        await Promise.all(
          Object.entries(connectionInfo.transactions).map(
            async ([key, trx]) => {
              if (!(testTransaction.dbs as any)[key]) {
                await trx.commit().execute()
              }
            },
          ),
        )
      } catch {
        await Promise.all(
          Object.entries(connectionInfo.transactions).map(
            async ([key, trx]) => {
              if (!(testTransaction.dbs as any)[key]) {
                await trx.rollback().execute()
              }
            },
          ),
        )
      } finally {
        requestConnections.delete(request)
      }
    }
  })

  fastify.addHook('onError', async (request) => {
    const connectionInfo = requestConnections.get(request)
    if (
      connectionInfo &&
      connectionInfo.savepointName &&
      connectionInfo.transactions
    ) {
      try {
        await Promise.all(
          Object.entries(connectionInfo.transactions).map(
            async ([key, trx]) => {
              if (!(testTransaction.dbs as any)[key]) {
                await trx.rollback().execute()
              } else {
                await trx
                  .rollbackToSavepoint(connectionInfo.savepointName)
                  .execute()
              }
            },
          ),
        )
      } catch {
        try {
          await Promise.all(
            Object.entries(connectionInfo.transactions).map(
              async ([key, trx]) => {
                if (!(testTransaction.dbs as any)[key]) {
                  await trx.rollback().execute()
                }
              },
            ),
          )
        } catch {
          // Log the final rollback error
        }
      } finally {
        requestConnections.delete(request)
      }
    }
  })
})
