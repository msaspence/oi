/**
 * Gets the base URL for API clients, handling lvh.me domain detection.
 *
 * When running locally with lvh.me (for subdomain cookie support), the config
 * may specify 'localhost' as the host. This function detects if the current
 * page is on an lvh.me domain and adjusts the API host accordingly.
 *
 * @param host - The configured API host (e.g., 'localhost' or 'api.example.com')
 * @param port - The configured API port
 * @returns The full base URL for API requests
 */
export function getClientBaseUrl(host: string, port: number): string {
  const currentHost = getCurrentHostname()
  const isLvhDomain = currentHost.match(/(^|\.)lvh\.me$/)
  const actualHost = isLvhDomain && host === 'localhost' ? currentHost : host
  return `https://${actualHost}:${port}`
}

function getCurrentHostname(): string {
  try {
    // Check if we're in a browser environment
    if (typeof globalThis !== 'undefined' && 'location' in globalThis) {
      const location = (globalThis as { location?: { hostname?: string } })
        .location
      return location?.hostname ?? ''
    }
  } catch {
    // Ignore errors and fall back to empty string
  }
  return ''
}
