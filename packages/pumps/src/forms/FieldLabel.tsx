import { CircleQuestionMarkIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'

import { Label } from '../display/Label.tsx'
import { Popover, PopoverContent, PopoverTrigger } from '../display/Popover.tsx'

const fieldLabelStyles = cva({
  base: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 2,
    cursor: 'pointer',
    gap: 2,
  },
  variants: {
    variant: { default: {}, inline: { whiteSpace: 'nowrap' } },
    size: {
      xs: { marginBottom: 1, fontSize: 'xs' },
      sm: { marginBottom: 1, fontSize: 'sm' },
      md: { fontSize: 'md' },
      lg: { fontSize: 'lg' },
    },
  },
})

export function FieldLabel({
  className,
  children,
  helpPopover,
  variant,
  size = 'sm',
  ...props
}: ComponentProps<typeof Label> & {
  helpPopover?: ReactNode
  variant?: 'default' | 'inline' | 'inverse-inline'
  size?: 'xs' | 'sm' | 'md' | 'lg'
}) {
  return (
    <div
      className={cx(
        'FieldLabel',
        css(
          fieldLabelStyles.raw({
            variant: variant === 'inverse-inline' ? 'inline' : variant,
            size,
          }),
          className,
        ),
      )}
      data-component="FieldLabel"
    >
      <Label {...props} size={size}>
        {children}
      </Label>
      {helpPopover && (
        <Popover>
          <PopoverTrigger>
            <CircleQuestionMarkIcon
              aria-label={`More in depth information ${typeof children === 'string' ? `about ${children}` : ''}`}
              className={css({ cursor: 'pointer' })}
              data-testid="field-help-icon"
              size="16px"
            />
          </PopoverTrigger>
          <PopoverContent
            side="right"
            style={{ '--radix-popover-width': '350px' }}
          >
            {helpPopover}
          </PopoverContent>
        </Popover>
      )}
    </div>
  )
}
