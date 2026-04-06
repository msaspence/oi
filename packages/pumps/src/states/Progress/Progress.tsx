import * as ProgressPrimitive from '@radix-ui/react-progress'
import type { ComponentProps } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

const indicatorStyles = cva({
  base: {
    width: 'full',
    height: 'full',
    flex: 1,
    borderRadius: 'full',
    backgroundColor: 'primary',
    transition: 'transform 300ms ease-in-out',
  },
  variants: {
    shouldPulse: {
      true: {
        animation: `background-swipe 1.2s linear infinite`,
        backgroundImage:
          'linear-gradient(to right, var(--colors-primary), 20%,  var(--colors-slate-500), 30%, var(--colors-primary) 50%)',
        backgroundPosition: '500px 50%',
        backgroundSize: '500px 100%',
      },
      false: {},
    },
  },
})

const rootStyles = cva({
  base: {
    position: 'relative',
    overflow: 'hidden',
    height: 2,
    borderRadius: 'full',
    backgroundColor: 'primary/20',
  },
  variants: {
    shouldPing: { true: { animation: 'outline-ping 0.3s linear' }, false: {} },
  },
})
/**
 * Renders a styled progress bar with optional title and percentage output.
 *
 * @param className optional class name applied to the root progress element
 * @param value current progress value expected in the inclusive range of 0 to 1
 * @param disablePulse disables pulsating animation when true
 * @param showPercentage controls whether the percentage value is displayed
 * @param title optional label displayed above the progress bar
 */
export function Progress({
  className,
  value,
  disablePulse = false,
  showPercentage = false,
  title,
  ...props
}: ComponentProps<typeof ProgressPrimitive.Root> & {
  disablePulse?: boolean
  title?: string
  showPercentage?: boolean
  value?: number
}) {
  const progressValue =
    typeof value === 'number' ? Math.max(0, Math.min(value, 1)) : 0
  const percentageValue = progressValue * 100
  const shouldPulse = !disablePulse && progressValue < 1

  return (
    <div data-component="Progress">
      {title || showPercentage ? (
        <div
          className={css({
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 2,
          })}
        >
          {title && <div>{title}</div>}
          {showPercentage && (
            <div className={css({ marginLeft: 'auto' })}>
              {Math.round(percentageValue)}%
            </div>
          )}
        </div>
      ) : null}
      <ProgressPrimitive.Root
        aria-busy={value !== 1 ? 'true' : 'false'}
        className={cx(
          rootStyles({ shouldPing: !!(!disablePulse && value && value >= 1) }),
          className,
        )}
        data-slot="progress"
        {...props}
      >
        <ProgressPrimitive.Indicator
          className={indicatorStyles({ shouldPulse })}
          data-pulsing={shouldPulse ? 'true' : 'false'}
          data-slot="progress-indicator"
          style={{ transform: `translateX(${percentageValue - 100}%)` }}
        />
      </ProgressPrimitive.Root>
    </div>
  )
}
