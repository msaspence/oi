export function getFocusableElements(): HTMLElement[] {
  const focusableSelectors = [
    'a[href]',
    'area[href]',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'button:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ]
  const elements = Array.from(
    document.querySelectorAll(focusableSelectors.join(',')),
  ) as HTMLElement[]
  return elements.sort(({ tabIndex: a }, { tabIndex: b }) => {
    if (a > 0 && b > 0) return a - b
    if (a > 0) return -1
    if (b > 0) return 1
    return 0
  })
}
