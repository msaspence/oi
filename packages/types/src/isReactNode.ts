import { Fragment, isValidElement, type ReactNode } from 'react'

export function isReactNode(value: unknown): value is ReactNode {
  // 1) null, undefined, boolean are allowed
  if (value === null || value === undefined || typeof value === 'boolean') {
    return true
  }

  // 2) strings & numbers
  const t = typeof value
  if (t === 'string' || t === 'number') {
    return true
  }

  // 3) React elements
  if (isValidElement(value)) {
    return true
  }

  // 4) arrays: every item must itself be a ReactNode
  if (Array.isArray(value)) {
    return value.every(isReactNode)
  }

  // 5) React fragments: they’re also elements, but we can guard explicitly
  //    by checking the special React.Fragment symbol
  if (
    typeof value === 'object' &&
    value !== null &&
    (value as any).type === Fragment
  ) {
    // fragments hold `props.children`, which can be anything ReactNode
    // so we recursively check that too
    return isReactNode((value as any).props?.children)
  }

  // anything else (e.g. Date, Map, plain object) is not a ReactNode
  return false
}
