declare const window: any

export function mockFlags(flags: { [flag: string]: boolean }) {
  if (typeof window === 'undefined') return
  window.flags?.override(flags)
}

export function clearMockedFlags() {
  if (typeof window === 'undefined') return
  window.flags?.resetOverrides()
}
