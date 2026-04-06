import { getFocusableElements } from './getFocusableElements.ts'

export function focusNext(element: HTMLElement | null, move = 1) {
  if (!element) return
  const focusableElements = getFocusableElements()
  const currentIndex = focusableElements.indexOf(element)
  const size = focusableElements.length
  const nextIndex = (((currentIndex + move) % size) + size) % size
  focusableElements[nextIndex]?.focus()
}

export function focusPrevious(element: HTMLElement | null, move = 1) {
  return focusNext(element, -1 * move)
}
