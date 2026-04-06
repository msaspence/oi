import hljs from 'highlight.js/lib/common'
import { Highlight, themes } from 'prism-react-renderer'
import { useState } from 'react'

import { css, cva, cx } from '@msaspence/styled-system/css'
import type { SystemStyleObject } from '@msaspence/styled-system/types'

const codeStyles = cva({
  base: { position: 'relative', overflow: 'hidden', fontFamily: 'monospace' },
  variants: {
    color: {
      default: { backgroundColor: 'code-background' },
      destructive: {
        // eslint-disable-next-line @pandacss/no-invalid-token-paths
        backgroundColor: '{colors.red.800/80}',
        '& *': {
          color: '{colors.red.100} !important',
          textShadow: 'none !important',
        },
      },
    },
    padded: {
      true: { '& pre': { padding: 4 } },
      false: { '& pre': { padding: 2 } },
    },
    variant: {
      block: {
        borderRadius: 'lg',
        '.dark & [data-slot="Code-language"]': { borderTopRightRadius: 'lg' },
        '& [data-slot="Code-language"]': { borderBottomLeftRadius: 'lg' },
        '& pre': { display: 'inline-block', width: 'auto' },
      },
      inline: {
        display: 'inline',
        borderRadius: 'sm',
        fontSize: '80%',
        '& div, & pre': { display: 'inline' },
      },
    },
  },
  compoundVariants: [
    {
      variant: 'inline',
      padded: true,
      css: { '& pre': { paddingX: 1.5, paddingY: 0.5 } },
    },
    {
      variant: 'inline',
      padded: false,
      css: { '& pre': { paddingX: 1, paddingY: 0.5 } },
    },
  ],
})

export function Code({
  color = 'default',
  children,
  className: classNameProp,
  variant = 'block',
  padded = true,
  language,
}: {
  color?: 'default' | 'destructive'
  children: string
  className?: SystemStyleObject
  variant?: 'block' | 'inline'
  padded?: boolean
  language?: string | false
}) {
  const [languageLabelWidth, setLanguageLabelWidth] = useState<number>(0)
  if (!children) return null
  const detectedLanguage =
    (language ||
      hljs.highlightAuto(children, [
        'ts',
        'tsx',
        'js',
        'jsx',
        'json',
        ...hljs.listLanguages(),
      ]).language) ??
    'plaintext'
  return (
    <Highlight
      code={children}
      language={detectedLanguage}
      theme={themes.oneDark}
    >
      {({
        className,
        style: { backgroundColor, ...style },
        tokens,
        getLineProps,
        getTokenProps,
      }) => {
        return (
          <div
            className={cx(
              css(codeStyles.raw({ variant, color, padded }), classNameProp),
              className,
            )}
            style={style}
          >
            {variant === 'block' && language !== false && (
              <div
                className={css({
                  position: 'absolute',
                  top: '0px',
                  right: '0px',
                  backgroundColor: 'code-lang-background',
                  color: '{colors.zinc.400}',
                  fontSize: 'xs',
                  fontWeight: '900',
                  paddingX: 2,
                  paddingY: 1,
                })}
                data-slot="Code-language"
                ref={(node) => {
                  if (node) {
                    const { width } = node.getBoundingClientRect()
                    setLanguageLabelWidth(width)
                  }
                }}
              >
                {detectedLanguage}
              </div>
            )}
            <div className={css({ overflow: 'auto' })} data-slot="Code-content">
              <pre
                style={{
                  paddingRight: languageLabelWidth
                    ? `${languageLabelWidth + 16}px`
                    : undefined,
                }}
              >
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })}>
                    {line.map((token, key) => {
                      return <span key={key} {...getTokenProps({ token })} />
                    })}
                  </div>
                ))}
              </pre>
            </div>
          </div>
        )
      }}
    </Highlight>
  )
}
