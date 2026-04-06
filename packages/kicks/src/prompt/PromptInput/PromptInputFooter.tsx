import type { ComponentProps } from 'react'

import { InputGroupAddon } from '@msaspence/pumps'
import { css, cx } from '@msaspence/styled-system/css'

export type PromptInputFooterProps = Omit<
  ComponentProps<typeof InputGroupAddon>,
  'align'
>

export const PromptInputFooter = ({
  className,
  ...props
}: PromptInputFooterProps) => (
  <InputGroupAddon
    align="block-end"
    className={cx(css({ justifyContent: 'space-between', gap: 1 }), className)}
    {...props}
  />
)
