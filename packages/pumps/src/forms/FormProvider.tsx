import { zodResolver } from '@hookform/resolvers/zod'
import type { ReactNode } from 'react'
import { createContext, useContext, useEffect } from 'react'
import type { FormSubmitHandler } from 'react-hook-form'
import {
  type DefaultValues,
  Form,
  FormProvider as HookFormProvider,
  useForm,
  useFormContext as useHookFormContext,
  type UseFormProps,
} from 'react-hook-form'
import { merge } from 'ts-deepmerge'
import type { z } from 'zod'

export function createFormContext<T extends z.ZodTypeAny>({
  schema,
  ...rest
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: UseFormProps<z.infer<T>, any, z.output<T>> & { schema?: T }) {
  const FormContext = createContext(false)
  return {
    FormProvider({
      children,
      defaultValues,
      className,
      onSubmit,
      onChange,
      ...props
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    }: UseFormProps<z.infer<T>, any, z.output<T>> & {
      className?: string
      children: ReactNode
      onSubmit?: FormSubmitHandler<z.output<T>>
      onChange?: (values: z.infer<T>) => void
    }) {
      const schemaDefaults = schema ? schema.safeParse({}).data : undefined
      const mergedDefaults = schemaDefaults
        ? merge(schemaDefaults, defaultValues || {})
        : defaultValues
      const form = useForm<z.infer<T>, any, z.output<T>>({
        resolver: schema && zodResolver(schema),
        mode: 'onChange',
        defaultValues: mergedDefaults as DefaultValues<z.infer<T>>,
        ...rest,
        ...props,
      })
      useEffect(() => {
        if (!onChange) return
        const subscription = form.watch((value) => {
          onChange(value as z.infer<T>)
        })
        return () => subscription.unsubscribe()
      }, [form, onChange])
      return (
        <HookFormProvider {...form}>
          <Form
            className={className}
            control={form.control}
            onSubmit={onSubmit}
          >
            {children}
          </Form>
        </HookFormProvider>
      )
    },

    useFormContext() {
      const context = useHookFormContext()
      const correctContext = useContext(FormContext)
      if (!correctContext) {
        throw new Error(
          'useFormContext must be used within its corresponding FormProvider',
        )
      }
      if (!context) {
        throw new Error('useFormContext must be used within a FormProvider')
      }
      return context
    },
  }
}
