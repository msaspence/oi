import type { FieldErrors } from 'react-hook-form'

import { css, cva, cx } from '@msaspence/styled-system/css'

import { useFreezableValue } from '../hooks/useFreezableValue.ts'

export type FieldHintAndErrorProps = {
  hint?: string
  error?: FieldErrors<any>[string] | null // eslint-disable-line @typescript-eslint/no-explicit-any
  type?: string
}

const styles = cva({
  base: { position: 'relative', display: 'grid', alignItems: 'start' },
  variants: {
    type: { default: { marginTop: 2 }, checkbox: { marginTop: 0.5 } },
  },
})
export function FieldHintAndError(props: FieldHintAndErrorProps) {
  const { hint, error, type } = props
  const frozenError = useFreezableValue(error, !error)
  if (!hint && !frozenError) return null
  return (
    <div
      className={styles({ type: type === 'checkbox' ? 'checkbox' : 'default' })}
    >
      {hint && (
        <div
          className={cx(
            error && 'has-error',
            css({
              width: '100%',
              color: 'muted-foreground',
              fontSize: 'sm',
              gridArea: '1 / 1',
              opacity: 1,
              transition: 'opacity 0.2s ease-in-out',
              '&.has-error': { opacity: 0 },
            }),
          )}
        >
          {hint}
        </div>
      )}
      {frozenError && (
        <div
          className={cx(
            error && 'has-error',
            css({
              width: '100%',
              color: 'destructive',
              gridArea: '1 / 1',
              opacity: 0,
              transition: 'opacity 0.2s ease-in-out',
              '&.has-error': { opacity: 1 },
            }),
          )}
        >
          {typeof frozenError.message === 'string'
            ? frozenError.message
            : 'Unknown error'}
        </div>
      )}
    </div>
  )
}
