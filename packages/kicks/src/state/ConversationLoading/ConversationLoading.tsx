import { CircleIcon } from 'lucide-react'
import { useMemo } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export function ConversationLoading({
  children,
  className,
}: {
  children?: string
  className?: string
}) {
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          alignItems: 'center',
          marginRight: '-0.5',
          color: 'foreground',
          gap: 4,
          marginStart: 1,
        }),
        className,
      )}
    >
      <div className={css({ display: 'flex', alignItems: 'center', gap: 0.5 })}>
        <CircleFullIcon delay={0} />
        <CircleFullIcon delay={0.15} />
        <CircleFullIcon delay={0.3} />
      </div>
      {children && <div className={css({ fontSize: 'lg' })}>{children}</div>}
    </div>
  )
}
const BOUNCE_LENGTH = 1000

function CircleFullIcon({ delay }: { delay: number }) {
  const offset = useMemo(() => {
    return Date.now() % BOUNCE_LENGTH
  }, [])
  return (
    <CircleIcon
      className={css({ marginTop: 2, animation: 'bounce', fill: 'inherit' })}
      size={8}
      style={{
        animationDelay: `-${delay * BOUNCE_LENGTH + offset}ms`,
        animationDuration: `${BOUNCE_LENGTH}ms`,
      }}
    />
  )
}
