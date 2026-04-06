import { css } from '@msaspence/styled-system/css'

export function DeferredMarker({ isDeferred }: { isDeferred: boolean }) {
  if (!isDeferred) {
    return null
  }
  return (
    <div
      className={css({ display: 'none' })}
      data-testid="deferred-content-pending"
    />
  )
}
