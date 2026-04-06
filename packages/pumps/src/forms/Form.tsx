import type { FormEvent, ReactNode } from 'react'

export function Form({
  children,
  onSubmit,
}: {
  children: ReactNode
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onSubmit?.(e)
      }}
    >
      {children}
    </form>
  )
}
