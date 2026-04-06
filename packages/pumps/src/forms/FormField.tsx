import { type ComponentProps, forwardRef } from 'react'
import { useController } from 'react-hook-form'

import { Field } from './Field.tsx'

export const FormField = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  Parameters<typeof useController>[0] & ComponentProps<typeof Field>
>(function FormField(
  props: Parameters<typeof useController>[0] & ComponentProps<typeof Field>,
  ref,
) {
  const { field, formState } = useController(props)
  return (
    <Field
      {...field}
      {...props}
      error={formState.errors[props.name]}
      onChange={(value: any) => {
        field.onChange(value)
        props.onChange?.(value)
      }}
      ref={ref}
    />
  )
})
