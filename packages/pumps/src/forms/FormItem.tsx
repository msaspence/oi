import type { ComponentProps } from 'react'
import { useId } from 'react'

import { css, cx } from '@msaspence/styled-system/css'

import { FormItemContext } from './FormContext.tsx'

const formItemStyles = css({ display: 'grid', gap: '2' })

export function FormItem({ className, ...props }: ComponentProps<'div'>) {
  const id = useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        className={cx(formItemStyles, className)}
        data-slot="form-item"
        {...props}
      />
    </FormItemContext.Provider>
  )
}
