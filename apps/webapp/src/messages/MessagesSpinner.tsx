import { CardContent, LoadingSpinner } from '@msaspence/pumps'
import { css } from '@msaspence/styled-system/css'

export function MessagesSpinner() {
  return (
    <CardContent
      className={{
        display: 'flex',
        justifyContent: 'center',
        minHeight: '12rem',
      }}
    >
      <LoadingSpinner
        className={css({
          color: 'muted-foreground',
          gap: 3,
        })}
        size="lg"
      >
        Loading messages...
      </LoadingSpinner>
    </CardContent>
  )
}
