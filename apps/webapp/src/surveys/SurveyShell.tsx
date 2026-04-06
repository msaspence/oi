import type { ReactNode } from 'react'

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Toaster,
  Typography,
} from '@msaspence/pumps'
import { css } from '@msaspence/styled-system/css'

export function SurveyShell({
  children,
  description,
  title,
}: {
  children: ReactNode
  description: string
  title: string
}) {
  return (
    <main
      className={css({
        minHeight: '100vh',
        background:
          'linear-gradient(180deg, {colors.stone.100} 0%, {colors.orange.50} 42%, {colors.bg} 100%)',
        color: 'foreground',
        paddingX: 4,
        paddingY: 8,
      })}
    >
      <Toaster />
      <section
        className={css({
          marginX: 'auto',
          maxWidth: '4xl',
          width: 'full',
        })}
      >
        <Card
          className={{
            borderColor: 'border',
            borderWidth: '1px',
          }}
          shadow
        >
          <CardHeader
            className={{
              gap: 2,
            }}
          >
            <Typography
              as="p"
              className={{
                color: 'muted-foreground',
                fontSize: 'sm',
                letterSpacing: 'widest',
                textTransform: 'uppercase',
              }}
              neutralMargin
              variant="body"
            >
              Survey Studio
            </Typography>
            <CardTitle>
              <Typography as="h1" neutralMargin variant="pageHeading">
                {title}
              </Typography>
            </CardTitle>
            <CardDescription>
              <Typography
                className={{ color: 'muted-foreground' }}
                neutralMargin
                variant="pageSubHeading"
              >
                {description}
              </Typography>
            </CardDescription>
          </CardHeader>

          {children}
        </Card>
      </section>
    </main>
  )
}
