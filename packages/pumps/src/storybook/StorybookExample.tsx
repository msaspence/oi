import type { StoryContext } from '@storybook/react'
import type { ReactNode } from 'react'

import { css } from '@msaspence/styled-system/css'

import { JsxCode } from '../debug/Code/index.ts'
import { Card } from '../display/Card/Card.tsx'
import { CardContent } from '../display/Card/CardContent.tsx'
import { CardHeader } from '../display/Card/CardHeader.tsx'
import { CardTitle } from '../display/Card/CardTitle.tsx'
import { Typography } from '../display/Typography.tsx'

export function StorybookExample({
  children,
  code,
  exampleWidth,
  notes,
  storyContext: { title, name },
}: {
  children?: ReactNode
  exampleWidth?: string | number
  code?: ReactNode
  notes?: ReactNode
  storyContext: StoryContext
}) {
  const titleParts = title?.split('/') || []
  const lastTitlePart = titleParts[titleParts.length - 1] || 'Example'
  return (
    <div className={css({ marginBottom: 5 })}>
      <Typography variant="pageHeading">
        {lastTitlePart}: {name ?? 'Default'}
      </Typography>

      {children && (
        <div
          className={css({ marginTop: 8, marginBottom: 16, paddingX: 4 })}
          style={{ width: exampleWidth }}
        >
          {children}
        </div>
      )}
      {notes && (
        <Card className={css.raw({ maxWidth: '500px', marginY: 5 })}>
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>{notes}</CardContent>
        </Card>
      )}

      <Typography as="h2" variant="entityHeading">
        Code
      </Typography>

      <JsxCode>{code ?? children}</JsxCode>
    </div>
  )
}
