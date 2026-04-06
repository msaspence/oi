import type { HTMLAttributes } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

export type PromptInputBodyProps = HTMLAttributes<HTMLDivElement>

export const PromptInputBody = ({
  className,
  ...props
}: PromptInputBodyProps) => (
  <div className={cx(css({ display: 'contents' }), className)} {...props} />
)
