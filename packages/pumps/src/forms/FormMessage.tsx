import { css, cx } from '@msaspence/styled-system/css'

import { useFormField } from './FormContext.tsx'

const formMessageStyles = css({ color: 'destructive', fontSize: 'sm' })

export function FormMessage({
  className,
  ...props
}: React.ComponentProps<'p'>) {
  const { error, formMessageId } = useFormField()
  const body = error ? String(error?.message ?? '') : props.children

  if (!body) {
    return null
  }

  return (
    <p
      className={cx(formMessageStyles, className)}
      data-slot="form-message"
      id={formMessageId}
      {...props}
    >
      {body}
    </p>
  )
}
