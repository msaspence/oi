import type { ComponentProps } from 'react'

import { Button } from '../Button/Button.tsx'

export function InputGroupButton({
  type = 'button',
  variant = 'ghost',
  size = 'sm',
  ...props
}: ComponentProps<typeof Button>) {
  return <Button size={size} type={type} variant={variant} {...props} />
}
