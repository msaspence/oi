import { createORPCClient } from '@orpc/client'
import { RPCLink } from '@orpc/client/fetch'
import type { RouterClient } from '@orpc/server'
import { createTanstackQueryUtils } from '@orpc/tanstack-query'

import { getConfig } from '@msaspence/config'

import { prefix } from './prefix.ts'
import type { Router } from './router.ts'

export type { Router } from './router.ts'

function getCurrentHostname(): string {
  try {
    if (typeof globalThis !== 'undefined' && 'location' in globalThis) {
      const location = (globalThis as { location?: { hostname?: string } })
        .location
      return location?.hostname ?? ''
    }
  } catch {
    // Ignore environment-specific access failures.
  }

  return ''
}

const host = `${getConfig('@msaspence/server.host') ?? 'localhost'}`
const port = Number(getConfig('@msaspence/server.port'))

if (!Number.isInteger(port) || port <= 0) {
  throw new Error('Invalid config value @msaspence/server.port')
}

const currentHost = getCurrentHostname()
const isLvhDomain = currentHost.match(/(^|\.)lvh\.me$/)
const actualHost = isLvhDomain && host === 'localhost' ? currentHost : host
const useHttps = getConfig('@msaspence/server.https', 'boolean')
const protocol = useHttps ? 'https' : 'http'

export const baseUrl = `${protocol}://${actualHost}:${port}`

const link = new RPCLink({
  url: `${baseUrl}${prefix}`,
  headers: {},
  fetch: (request, init) => fetch(request, { ...init, credentials: 'include' }),
})

export const fetchClient: RouterClient<Router> = createORPCClient(link)
export const client = createTanstackQueryUtils(fetchClient)
