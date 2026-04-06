import type { ComponentProps } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { useFormField } from './FormContext.tsx'

const formDescriptionStyles = css({ fontSize: 'sm' })

export function FormDescription({ className, ...props }: ComponentProps<'p'>) {
  const { formDescriptionId } = useFormField()

  return (
    <p
      className={cx(formDescriptionStyles, className)}
      data-slot="form-description"
      id={formDescriptionId}
      {...props}
    />
  )
}
