import { css } from '@msaspence/styled-system/css'

import { LoadingSpinner } from '../states/LoadingSpinner/LoadingSpinner.tsx'

export function LoadingScreen() {
  return (
    <div
      aria-busy="true"
      className={css({
        display: 'flex',
        height: '30vh',
        alignItems: 'center',
        justifyContent: 'center',
      })}
      data-testid="suspense-boundary"
    >
      <LoadingSpinner size="lg" />
    </div>
  )
}
