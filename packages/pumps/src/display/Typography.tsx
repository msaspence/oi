import type { CSSProperties, ElementType, ReactNode } from 'react'

import type { Styles } from '@msaspence/styled-system/css'
import { css, cva } from '@msaspence/styled-system/css'

export const typographyVariants = cva({
  base: {
    display: 'block',
    lineHeight: 1.2,
    marginBlock: 2,
    '& .TooltipTrigger': { cursor: 'help', textDecoration: 'underline dashed' },
    '&:first-child': { marginTop: 0 },
  },
  variants: {
    block: {
      true: {
        margin: 0,
        '& > :first-child': { marginTop: 0 },
        '& li': { marginBlock: 1 },
        '& p': { marginY: 2 },
        '& ul': { marginLeft: 6, listStyleType: 'disc', marginY: 2 },
      },
    },
    neutralMargin: { true: { '&&': { margin: 0 } } },
    variant: {
      pageHeading: { textStyle: 'pageHeading' },
      pageSubHeading: { textStyle: 'pageSubHeading' },
      subHeading: { textStyle: 'subHeading' },
      sectionHeading: {
        marginTop: 6,
        marginBottom: 4,
        textStyle: 'sectionHeading',
      },
      appHeader: { textStyle: 'appHeader' },
      body: { textStyle: 'body' },
      button: { textStyle: 'button' },
      entityHeading: { textStyle: 'entityHeading' },
      paragraphHeading: { textStyle: 'paragraphHeading' },
    },
  },
})

export function Typography({
  as,
  block = false,
  children,
  className,
  neutralMargin,
  style,
  variant,
}: {
  as?: ElementType
  block?: boolean
  children: ReactNode
  className?: Styles
  style?: CSSProperties
  neutralMargin?: boolean
  variant?:
    | 'pageHeading'
    | 'subHeading'
    | 'appHeader'
    | 'body'
    | 'entityHeading'
    | 'sectionHeading'
    | 'pageSubHeading'
    | 'paragraphHeading'
}) {
  const Component = as || 'span'
  return (
    <Component
      className={css(
        typographyVariants.raw({ variant, block, neutralMargin }),
        className,
      )}
      style={style}
    >
      {children}
    </Component>
  )
}
