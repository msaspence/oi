import { css } from '@msaspence/styled-system/css'

export function Empty({ children }: { children?: React.ReactNode }) {
  return (
    <div
      className={css({
        color: 'muted-foreground',
        paddingY: 16,
        textAlign: 'center',
      })}
    >
      {children}
    </div>
  )
}
