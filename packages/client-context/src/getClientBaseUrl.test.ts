import { getClientBaseUrl } from './getClientBaseUrl.ts'

describe('getClientBaseUrl', () => {
  const originalLocation = globalThis.location

  afterEach(() => {
    // Restore original location
    Object.defineProperty(globalThis, 'location', {
      value: originalLocation,
      writable: true,
      configurable: true,
    })
  })

  it('returns https URL with host and port', () => {
    expect.assertions(1)
    expect(getClientBaseUrl('api.example.com', 3001)).toBe(
      'https://api.example.com:3001',
    )
  })

  it('uses localhost when not in browser environment', () => {
    expect.assertions(1)
    Object.defineProperty(globalThis, 'location', {
      value: undefined,
      writable: true,
      configurable: true,
    })
    expect(getClientBaseUrl('localhost', 3001)).toBe('https://localhost:3001')
  })

  it('uses current hostname when on lvh.me and host is localhost', () => {
    expect.assertions(1)
    Object.defineProperty(globalThis, 'location', {
      value: { hostname: 'lvh.me' },
      writable: true,
      configurable: true,
    })
    expect(getClientBaseUrl('localhost', 3001)).toBe('https://lvh.me:3001')
  })

  it('uses current hostname when on subdomain.lvh.me and host is localhost', () => {
    expect.assertions(1)
    Object.defineProperty(globalThis, 'location', {
      value: { hostname: 'app.lvh.me' },
      writable: true,
      configurable: true,
    })
    expect(getClientBaseUrl('localhost', 3001)).toBe('https://app.lvh.me:3001')
  })

  it('does not replace host when on lvh.me but host is not localhost', () => {
    expect.assertions(1)
    Object.defineProperty(globalThis, 'location', {
      value: { hostname: 'lvh.me' },
      writable: true,
      configurable: true,
    })
    expect(getClientBaseUrl('api.production.com', 3001)).toBe(
      'https://api.production.com:3001',
    )
  })

  it('does not replace host when on non-lvh.me domain', () => {
    expect.assertions(1)
    Object.defineProperty(globalThis, 'location', {
      value: { hostname: 'example.com' },
      writable: true,
      configurable: true,
    })
    expect(getClientBaseUrl('localhost', 3001)).toBe('https://localhost:3001')
  })
})
