import { css, cx } from '@msaspence/styled-system/css'

export function PromptDisclaimer({ className }: { className?: string }) {
  return (
    <div
      className={cx(
        className,
        css({
          marginTop: 1,
          color: 'muted-foreground/75',
          fontSize: '2xs',
          textAlign: 'center',
          textWrap: 'balance',
          '@media (min-width: 600px)': { marginTop: 2, fontSize: 'xs' },
        }),
      )}
    >
      AI can make mistakes. You are responsible for your own safety.
    </div>
  )
}
