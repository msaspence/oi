import { type ReactNode, useId } from 'react'

import { css, cx } from '@msaspence/styled-system/css'
import { isReactNode } from '@msaspence/types'

type ColumnProps =
  | { maxWidth?: number; minWidth?: number; children: ReactNode }
  | ReactNode
export type CenteredPrimaryWithSecondaryProps = {
  className?: string
  header?: ReactNode
  footer?: ReactNode
  primary: ColumnProps
  secondary?: ColumnProps
}

export function CenteredPrimaryWithSecondary({
  className,
  header,
  primary: primaryProp,
  secondary: secondaryProp,
  footer,
}: CenteredPrimaryWithSecondaryProps) {
  const id = useId()
  const primary = isReactNode(primaryProp)
    ? { children: primaryProp }
    : primaryProp
  const secondary = isReactNode(secondaryProp)
    ? { children: secondaryProp }
    : secondaryProp
  return (
    <div
      className={cx(
        className,
        css({
          '--max-1-px': 'calc(var(--max-1) * 1px)',
          '--max-2-px': 'calc(var(--max-2) * 1px)',
          '--min-1-px': 'calc(var(--min-1) * 1px)',
          '--min-2-px': 'calc(var(--min-2) * 1px)',
        }),
      )}
      style={{
        '--max-1': primary.maxWidth ?? 270,
        '--max-2': secondary.maxWidth ?? 270,
        '--min-1': primary.minWidth ?? 200,
        '--min-2': secondary.minWidth ?? 200,
        container: `offset-two-column-${id} / inline-size`,
      }}
    >
      <div
        className={cx(
          'root',
          css({
            display: 'flex',
            flexBasis: 0,
            flexDirection: 'row',
            justifyContent: 'flex-start',
          }),
        )}
      >
        <style>
          {`
            @container offset-two-column-${id} (width < ${
              (primary.minWidth ?? 200) + (secondary.minWidth ?? 200)
            }px) {

              .header, .footer {
                max-width: var(--max-1-px);
                min-width: var(--min-1-px);
                margin-left: auto;
                margin-right: auto;
              }
              .columns {
                flex-wrap: wrap;
                justify-content: center;
                gap: var(--spacing-2);
                margin-top: calc(var(--spacing-2) * -1);
              }

              .secondary-content {
                padding-top: var(--spacing-2 );
              }

              .left-pad {
                display: none;
              }
            }
          `}
        </style>
        <div
          className={cx(
            'left-pad',
            css({
              maxWidth: 'calc(50% - var(--max-1-px) / 2)',
              flexBasis: 0,
              flexGrow: 1,
              flexShrink: 1000,
            }),
          )}
        />
        <div
          className={css({
            maxWidth:
              'calc(var(--max-1-px) + var(--max-2-px) + var(--spacing-8))',
            flexBasis: 0,
            flexGrow: 100,
          })}
        >
          {header && (
            <div
              className={cx(
                'header',
                css({
                  maxWidth:
                    'calc(var(--max-1-px) + var(--max-2-px) + var(--spacing-8))',
                }),
              )}
            >
              {header}
            </div>
          )}
          <div
            className={cx(
              'columns',
              css({
                display: 'flex',
                flexBasis: 0,
                flexDirection: 'row-reverse',
                flexGrow: 100,
                justifyContent: 'flex-end',
                gap: '8',
              }),
            )}
          >
            <div
              className={css({
                minWidth: 'var(--min-2-px)',
                maxWidth: 'var(--max-2-px)',
                flexBasis: 0,
                flexGrow: 'var(--max-2)',
                flexShrink: 1,
              })}
            >
              {secondary.children && (
                <div className="secondary-content">{secondary.children}</div>
              )}
            </div>
            <div
              className={cx(
                'col-primary',
                css({
                  minWidth: 'var(--min-1-px)',
                  maxWidth: 'var(--max-1-px)',
                  flexBasis: 0,
                  flexGrow: 'var(--max-1)',
                  flexShrink: 1,
                }),
              )}
            >
              {primary.children}
            </div>
          </div>
          {footer && <div className="footer">{footer}</div>}
        </div>
      </div>
    </div>
  )
}
