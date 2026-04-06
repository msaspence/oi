import { MessageCircleIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

import { Tooltip, Typography } from '@msaspence/pumps'
import { css, cx } from '@msaspence/styled-system/css'

export type ConversationEmptyStateProps = Omit<
  ComponentProps<'div'>,
  'title'
> & {
  title?: ReactNode
  description?: ReactNode
  icon?: ReactNode | true
  releaseLabel?: 'alpha' | 'beta'
}

export function ConversationEmptyState({
  className,
  title = 'No messages yet',
  description = 'Start a conversation to see messages here',
  icon,
  children,
  releaseLabel,
  ...props
}: ConversationEmptyStateProps) {
  const iconNode = icon === true ? <CircleIcon size={48} /> : icon
  const releaseLabelElement = releaseLabel && (
    <Tooltip
      asChild
      tooltip={
        releaseLabel === 'beta'
          ? 'Beta feature: Experimental, early preview.'
          : 'Alpha feature: Experimental, for internal testing only!'
      }
    >
      <div
        className={css(
          {
            position: 'absolute',
            bottom: '-2',
            left: '9',
            border: '2px solid var(--background)',
            borderRadius: 'full',
            backgroundColor: 'primary',
            color: 'primary-foreground',
            cursor: 'pointer',
            paddingX: 2,
            paddingY: 0,
          },
        )}
      >
        {releaseLabel === 'beta' ? 'Beta' : 'Alpha'}
      </div>
    </Tooltip>
  )
  return (
    <div
      className={cx(
        css({
          display: 'flex',
          width: 'full',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          paddingX: 8,
          textAlign: 'center',
        }),
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          {iconNode && (
            <div
              className={css({
                position: 'relative',
                color: 'muted-foreground',
              })}
            >
              {iconNode}
              {releaseLabelElement}
            </div>
          )}
          <div>
            <div className={css({ position: 'relative' })}>
              <Typography
                as="h3"
                className={css.raw({ marginBottom: 0, fontWeight: '400' })}
                variant="appHeader"
              >
                {title}
              </Typography>
              {!iconNode && (
                <div
                  className={css({
                    position: 'absolute',
                    top: 6,
                    left: '162px',
                  })}
                >
                  {releaseLabelElement}
                </div>
              )}
            </div>
            {description && (
              <Typography
                as="h4"
                className={css.raw({
                  marginTop: 1,
                  color: 'var(--muted-foreground)',
                  fontSize: '1.25em',
                  lineHeight: '1.2em',
                  transition: 'font-size 0.3s ease',

                  '@media (max-width: 400px)': { fontSize: '1em' },
                })}
                variant="pageHeading"
              >
                {description}
              </Typography>
            )}
          </div>
        </>
      )}
    </div>
  )
}

function CircleIcon({
  size = 36,
  ...props
}: ComponentProps<typeof MessageCircleIcon> & { size?: number }) {
  return (
    <div
      className={css({ position: 'relative' })}
      style={{ width: size, height: size }}
    >
      <MessageCircleIcon
        className={css({
          position: 'absolute',
          top: 0,
          left: 0,
          color: 'brand',
          fill: 'brand',
        })}
        {...props}
        size={size}
      />
      <Typography
        as="div"
        className={css.raw({
          position: 'absolute',
          top: '1.2px',
          left: 0,
          '@supports (-webkit-appearance: none)': { top: '2px', left: '0.5px' },
          marginTop: 0,
          textAlign: 'center',
          color: 'white',
          fontWeight: 'semibold',
        })}
        style={{
          width: `${size * 0.94}px`,
          fontSize: `${size * 0.79}px`,
          lineHeight: `${size}px`,
        }}
      >
        C
      </Typography>
    </div>
  )
}
