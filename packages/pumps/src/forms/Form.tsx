import type { FormEvent, ReactNode } from 'react'

export function Form({
  children,
  className,
  onSubmit,
}: {
  children: ReactNode
  className?: string
  onSubmit?: (e: FormEvent<HTMLFormElement>) => void
}) {
  return (
    <form
      className={className}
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
