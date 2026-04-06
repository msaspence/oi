import type { JSX } from 'react'

import { css } from '@msaspence/styled-system/css'

import { Code } from '../debug/Code/index.ts'

export function StorybookVariants<
  TVariant extends string | boolean | number,
  TLabel extends string,
>({
  exampleWidth,
  variants,
  variant: variantProp,
  render,
}: {
  exampleWidth?: string | number
  variants: Record<TLabel, TVariant>
  variant: string
  render: (variant: TVariant, label: TLabel) => JSX.Element
}) {
  const variantKeys = Object.keys(variants) as TLabel[]
  return (
    <div
      style={{
        display: 'flex',
        width: exampleWidth ? exampleWidth : 'auto',
        flexDirection: 'column',
        marginTop: 16,
        gap: 16,
      }}
    >
      {variantKeys.map((label) => {
        const variant = variants[label]
        const content = render(variant, label)
        return (
          <div className={css({ marginBottom: 6 })} key={label}>
            <div className={css({ marginBottom: 4, fontWeight: 'bold' })}>
              <span className={css({ paddingRight: 1, fontSize: 'md' })}>
                {label}:{' '}
              </span>
              <Code variant="inline">{`${variantProp}=${typeof variant !== 'string' ? '{' : ''}${JSON.stringify(variant)}${typeof variant !== 'string' ? '}' : ''}`}</Code>
            </div>
            {content}
          </div>
        )
        return (
          <div className={css({ marginBottom: 6 })} key={label}>
            <div className={css({ marginBottom: 4, fontWeight: 'bold' })}>
              <span className={css({ paddingRight: 1, fontSize: 'md' })}>
                {label}:{' '}
              </span>
              <Code variant="inline">
                {`${variantProp}=${typeof variant !== 'string' ? '{' : ''}${JSON.stringify(variant)}${typeof variant !== 'string' ? '}' : ''}`}
              </Code>
            </div>
            {content}
          </div>
        )
      })}
    </div>
  )
}
