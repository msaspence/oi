import Fastify from 'fastify'
import fs from 'node:fs'
import path from 'node:path'
import tls from 'node:tls'
import { fileURLToPath } from 'node:url'

import { getConfig } from '@msaspence/config'
import { registerCors } from '@msaspence/server-context'

import { registerControllers } from './app.ts'
import { registerStatusRoute } from './statusRoute.ts'

export async function startServer() {
  const host = getConfig('@msaspence/server.host', 'string') ?? 'localhost'
  const listen = getConfig('@msaspence/server.listen', 'string') ?? '0.0.0.0'
  const port = Number(getConfig('@msaspence/server.port', 'number') ?? 3000)
  const connectionTimeout = getConfig(
    '@msaspence/server.connectionTimeoutMs',
    'number',
  )
  const requestTimeout = getConfig(
    '@msaspence/server.requestTimeoutMs',
    'number',
  )

  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)
  const https = getConfig('@msaspence/server.https', 'boolean')

  const server = Fastify({
    logger: true,
    connectionTimeout,
    requestTimeout,
    https: https
      ? {
          // Default certificate (for localhost)
          key: fs.readFileSync(path.join(__dirname, '../localhost-key.pem')),
          cert: fs.readFileSync(path.join(__dirname, '../localhost.pem')),
          // SNI callback for different hosts
          SNICallback: (servername, callback) => {
            if (servername.endsWith('.lvh.me') || servername === 'lvh.me') {
              const context = tls.createSecureContext({
                key: fs.readFileSync(path.join(__dirname, '../lvh.me-key.pem')),
                cert: fs.readFileSync(path.join(__dirname, '../lvh.me.pem')),
              })
              callback(null, context)
            } else {
              // Use default certificate for localhost and other domains
              callback(null, undefined)
            }
          },
        }
      : null,
  })

  registerCors(server)
  await registerControllers(server)
  registerStatusRoute(server)

  await server.listen({ port, host: listen })
  // eslint-disable-next-line no-console
  console.log(`[Ready] ${https ? 'https' : 'http'}://${host}:${port}`)

  return server
}

if (import.meta.url === `file://${process.argv[1]}`) {
  startServer().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
