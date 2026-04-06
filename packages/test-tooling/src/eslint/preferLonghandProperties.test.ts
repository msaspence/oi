import * as parser from '@typescript-eslint/parser'
import { Linter } from 'eslint'

import { preferLonghandPropertiesRule } from './preferLonghandProperties.ts'

function createFlatConfig() {
  return [
    {
      files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
      plugins: {
        'msaspence-prefer-longhand': {
          rules: {
            'prefer-longhand-properties': preferLonghandPropertiesRule as never,
          },
        },
      },
      languageOptions: {
        parser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        parserOptions: { ecmaFeatures: { jsx: true } },
      },
      rules: {
        'msaspence-prefer-longhand/prefer-longhand-properties': 'error',
      },
    },
  ]
}

function lint(code: string) {
  const linter = new Linter()

  const config = createFlatConfig()

  return linter.verify(code, config as unknown as Linter.Config[], {
    filename: 'file.tsx',
  })
}

function lintAndFix(code: string) {
  const linter = new Linter()

  const config = createFlatConfig()

  return linter.verifyAndFix(
    code,
    config as unknown as Linter.Config[],
    'file.tsx',
  )
}

describe('prefer-longhand-properties rule', () => {
  it('accepts longhand properties', () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        marginTop: '1rem',
        padding: '1rem',
        backgroundColor: 'red',
      })
      `)

    expect(results).toHaveLength(0)
  })

  it('reports abbreviated margin properties', () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        mt: '1rem',
        mb: '2rem',
        ml: '3rem',
        mr: '4rem',
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "marginTop" over abbreviated "mt".',
      'Prefer longhand property "marginBottom" over abbreviated "mb".',
      'Prefer longhand property "marginLeft" over abbreviated "ml".',
      'Prefer longhand property "marginRight" over abbreviated "mr".',
    ])
  })

  it('reports abbreviated padding properties', () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        p: '1rem',
        pt: '1rem',
        pb: '2rem',
        pl: '3rem',
        pr: '4rem',
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "padding" over abbreviated "p".',
      'Prefer longhand property "paddingTop" over abbreviated "pt".',
      'Prefer longhand property "paddingBottom" over abbreviated "pb".',
      'Prefer longhand property "paddingLeft" over abbreviated "pl".',
      'Prefer longhand property "paddingRight" over abbreviated "pr".',
    ])
  })

  it('reports abbreviated background properties', () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        bg: 'red',
        bgColor: 'blue',
        bgImage: 'url(test.jpg)',
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "background" over abbreviated "bg".',
      'Prefer longhand property "backgroundColor" over abbreviated "bgColor".',
      'Prefer longhand property "backgroundImage" over abbreviated "bgImage".',
    ])
  })

  it('reports abbreviated width and height properties', () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        w: '100px',
        h: '50px',
        minW: '10px',
        maxW: '200px',
        minH: '5px',
        maxH: '100px',
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "width" over abbreviated "w".',
      'Prefer longhand property "height" over abbreviated "h".',
      'Prefer longhand property "minWidth" over abbreviated "minW".',
      'Prefer longhand property "maxWidth" over abbreviated "maxW".',
      'Prefer longhand property "minHeight" over abbreviated "minH".',
      'Prefer longhand property "maxHeight" over abbreviated "maxH".',
    ])
  })

  it('reports abbreviated position and flex properties', () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        pos: 'relative',
        flexDir: 'column',
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "position" over abbreviated "pos".',
      'Prefer longhand property "flexDirection" over abbreviated "flexDir".',
    ])
  })

  it('reports abbreviated properties in cva base styles', () => {
    expect.assertions(1)

    const results = lint(`
      import { cva } from '@msaspence/styled-system/css'

      export const styles = cva({
        base: {
          mt: '1rem',
          bg: 'red',
        },
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "marginTop" over abbreviated "mt".',
      'Prefer longhand property "background" over abbreviated "bg".',
    ])
  })

  it('reports abbreviated properties in cva variant styles', () => {
    expect.assertions(1)

    const results = lint(`
      import { cva } from '@msaspence/styled-system/css'

      export const styles = cva({
        variants: {
          size: {
            small: {
              p: '0.5rem',
              w: '50px',
            },
          },
        },
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "padding" over abbreviated "p".',
      'Prefer longhand property "width" over abbreviated "w".',
    ])
  })

  it('reports abbreviated properties in React style prop', () => {
    expect.assertions(1)

    const results = lint(`
      const Component = () => (
        <div
          style={{
            mt: '1rem',
            bg: 'red',
          }}
        />
      )
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "marginTop" over abbreviated "mt".',
      'Prefer longhand property "background" over abbreviated "bg".',
    ])
  })

  it('reports abbreviated properties in nested selectors', () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        _hover: {
          mt: '1rem',
          bg: 'blue',
        },
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Prefer longhand property "marginTop" over abbreviated "mt".',
      'Prefer longhand property "background" over abbreviated "bg".',
    ])
  })

  it('fixes abbreviated margin properties', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        mt: '1rem',
        mb: '2rem',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('marginTop')
    expect(report.output).toContain('marginBottom')
  })

  it('fixes abbreviated padding properties', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        p: '1rem',
        pt: '2rem',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('padding')
    expect(report.output).toContain('paddingTop')
  })

  it('fixes abbreviated background properties', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        bg: 'red',
        bgColor: 'blue',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('background')
    expect(report.output).toContain('backgroundColor')
  })

  it('fixes abbreviated width and height properties', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        w: '100px',
        h: '50px',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('width')
    expect(report.output).toContain('height')
  })

  it('fixes abbreviated properties in cva base styles', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { cva } from '@msaspence/styled-system/css'

      export const styles = cva({
        base: {
          mt: '1rem',
          bg: 'red',
        },
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('marginTop')
    expect(report.output).toContain('background')
  })

  it('fixes abbreviated properties in cva variant styles', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { cva } from '@msaspence/styled-system/css'

      export const styles = cva({
        variants: {
          size: {
            small: {
              p: '0.5rem',
              w: '50px',
            },
          },
        },
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('padding')
    expect(report.output).toContain('width')
  })

  it('fixes abbreviated properties in React style prop', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      const Component = () => (
        <div
          style={{
            mt: '1rem',
            bg: 'red',
          }}
        />
      )
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('marginTop')
    expect(report.output).toContain('background')
  })

  it('fixes abbreviated properties in nested selectors', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        _hover: {
          mt: '1rem',
          bg: 'blue',
        },
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('marginTop')
    expect(report.output).toContain('background')
  })

  it('fixes quoted property names', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        'mt': '1rem',
        "bg": 'red',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('marginTop')
    expect(report.output).toContain('background')
  })

  it('accepts shorthand properties like ringColor as specified in requirements', () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        ringColor: 'red',
        ring: '2px solid blue',
        ringWidth: '2px',
      })
      `)

    // ringColor, ring, and ringWidth should be accepted (not abbreviated versions of outline)
    expect(results).toHaveLength(0)
  })

  it('fixes multiple abbreviated properties together', () => {
    expect.assertions(3)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        mt: '1rem',
        p: '2rem',
        bg: 'red',
        w: '100px',
        h: '50px',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    const postLint = lint(report.output)
    expect(postLint).toHaveLength(0)
  })

  it('fixes abbreviated properties with px and py', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        px: '1rem',
        py: '2rem',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('paddingX')
    expect(report.output).toContain('paddingY')
  })

  it('fixes abbreviated properties with mx and my', () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        mx: 'auto',
        my: '2rem',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain('marginX')
    expect(report.output).toContain('marginY')
  })
})
