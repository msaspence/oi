import * as parser from '@typescript-eslint/parser'
import { Linter } from 'eslint'

import { sortedStylesRule } from './pandaStyleOrder.ts'

function createFlatConfig() {
  return [
    {
      files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
      plugins: {
        'panda-style-order': {
          rules: { 'sorted-styles': sortedStylesRule as never },
        },
      },
      languageOptions: {
        parser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        parserOptions: { ecmaFeatures: { jsx: true } },
      },
      rules: { 'panda-style-order/sorted-styles': 'error' },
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

describe('sorted-styles rule', () => {
  it('accepts idiomatic css call ordering', async () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        display: 'flex',
        color: 'red',
      })
      `)

    expect(results).toHaveLength(0)
  })

  it('reports css call with out-of-order properties', async () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        color: 'red',
        display: 'flex',
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Property "display" must come before "color" in css call.',
    ])
  })

  it('reports nested selectors', async () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        _hover: {
          color: 'red',
          display: 'flex',
        },
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Property "display" must come before "color" in css call > _hover.',
    ])
  })

  it('reports cva base styles', async () => {
    expect.assertions(1)

    const results = lint(`
      import { cva } from '@msaspence/styled-system/css'

      export const styles = cva({
        base: {
          color: 'red',
          display: 'flex',
        },
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Property "display" must come before "color" in cva base styles.',
    ])
  })

  it('reports cva variant styles', async () => {
    expect.assertions(1)

    const results = lint(`
      import { cva } from '@msaspence/styled-system/css'

      export const styles = cva({
        variants: {
          size: {
            small: {
              color: 'red',
              display: 'flex',
            },
          },
        },
      })
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Property "display" must come before "color" in cva variant styles > size > small.',
    ])
  })

  it('reports React style prop object literals', async () => {
    expect.assertions(1)

    const results = lint(`
      const Component = () => (
        <div
          style={{
            color: 'red',
            display: 'flex',
          }}
        />
      )
      `)

    expect(results.map((message) => message.message)).toStrictEqual([
      'Property "display" must come before "color" in style prop.',
    ])
  })

  it('accepts ordered groups separated by blank line', async () => {
    expect.assertions(1)

    const results = lint(`
      import { css } from '@msaspence/styled-system/css'

      css({
        display: 'flex',
        alignItems: 'center',

        padding: '1rem',
        margin: '0',
      })
      `)

    expect(results).toHaveLength(0)
  })

  it('fixes css call property ordering', async () => {
    expect.assertions(5)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        color: 'red',
        display: 'flex',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    const cssCallIndex = report.output.indexOf('css({')
    const displayIndex = report.output.indexOf("display: 'flex'")
    const colorIndex = report.output.indexOf("color: 'red'")

    expect(cssCallIndex).toBeGreaterThan(-1)
    expect(displayIndex).toBeGreaterThan(cssCallIndex)
    expect(colorIndex).toBeGreaterThan(displayIndex)
  })

  it('fixes cva base style ordering', async () => {
    expect.assertions(5)

    const report = lintAndFix(`
      import { cva } from '@msaspence/styled-system/css'

      export const styles = cva({
        base: {
          color: 'red',
          display: 'flex',
        },
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    const baseIndex = report.output.indexOf('base: {')
    const displayIndex = report.output.indexOf("display: 'flex'")
    const colorIndex = report.output.indexOf("color: 'red'")

    expect(baseIndex).toBeGreaterThan(-1)
    expect(displayIndex).toBeGreaterThan(baseIndex)
    expect(colorIndex).toBeGreaterThan(displayIndex)
  })

  it('fixes style prop ordering', async () => {
    expect.assertions(5)

    const report = lintAndFix(`
      const Component = () => (
        <div
          style={{
            color: 'red',
            display: 'flex',
          }}
        />
      )
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    const styleIndex = report.output.indexOf('style={{')
    const displayIndex = report.output.indexOf("display: 'flex'")
    const colorIndex = report.output.indexOf("color: 'red'")

    expect(styleIndex).toBeGreaterThan(-1)
    expect(displayIndex).toBeGreaterThan(styleIndex)
    expect(colorIndex).toBeGreaterThan(displayIndex)
  })

  it('fixes ordering inside blank-line groups while preserving separation', async () => {
    expect.assertions(8)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        alignItems: 'center',
        display: 'flex',

        margin: '0',
        padding: '1rem',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    const displayIndex = report.output.indexOf("display: 'flex'")
    const alignIndex = report.output.indexOf("alignItems: 'center'")
    const paddingIndex = report.output.indexOf("padding: '1rem'")
    const marginIndex = report.output.indexOf("margin: '0'")

    expect(displayIndex).toBeGreaterThan(-1)
    expect(alignIndex).toBeGreaterThan(displayIndex)
    expect(paddingIndex).toBeGreaterThan(-1)
    expect(marginIndex).toBeGreaterThan(paddingIndex)
    const segmentGap = report.output.slice(alignIndex, paddingIndex)
    expect(segmentGap).toMatch(/alignItems: 'center',[^\S\r\n]*\n\s*\n/s)
    const postLint = lint(report.output)
    expect(postLint).toHaveLength(0)
  })

  it('fixes single-line css call ordering without dropping commas', async () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      const styles = css({ color: 'red', display: 'flex', padding: '1rem' })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain(
      "css({ display: 'flex', padding: '1rem', color: 'red' })",
    )
    expect(report.output).toContain(", color: 'red'")
  })

  it('keeps comma when two single-line properties are swapped', async () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      const styles = css({ color: 'red', display: 'flex' })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain("css({ display: 'flex', color: 'red' })")
    expect(report.output).toContain(", color: 'red'")
  })

  it('preserves trailing comma for single-line css call', async () => {
    expect.assertions(4)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      const styles = css({ color: 'red', display: 'flex', })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain("css({ display: 'flex', color: 'red', })")
    expect(report.output).toContain(", color: 'red', })")
  })

  it('moves underscore-prefixed selectors after style declarations', async () => {
    expect.assertions(5)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        _hover: {
          color: 'blue',
        },
        color: 'red',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    const colorIndex = report.output.indexOf("color: 'red'")
    const hoverIndex = report.output.indexOf('_hover:')

    expect(colorIndex).toBeGreaterThan(-1)
    expect(hoverIndex).toBeGreaterThan(-1)
    expect(colorIndex).toBeLessThan(hoverIndex)
  })

  it('moves ampersand selectors after style declarations', async () => {
    expect.assertions(5)

    const report = lintAndFix(`
      import { css } from '@msaspence/styled-system/css'

      css({
        '& .child': {
          color: 'green',
        },
        color: 'red',
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    const colorIndex = report.output.indexOf("color: 'red'")
    const childIndex = report.output.indexOf("'& .child':")

    expect(colorIndex).toBeGreaterThan(-1)
    expect(childIndex).toBeGreaterThan(-1)
    expect(colorIndex).toBeLessThan(childIndex)
  })

  it('fixes nested styles with multiple properties without dropping commas', async () => {
    expect.assertions(5)

    const report = lintAndFix(`
      import { cva } from '@msaspence/styled-system/css'

      export const example = cva({
        base: {
          _invalid: {
            ringColor: 'destructive/20',
            borderColor: 'destructive',
            _dark: { ringColor: 'destructive/40' },
          },
        }
      })
      `)

    expect(report.fixed).toBe(true)
    expect(report.messages).toHaveLength(0)
    expect(report.output).toContain("borderColor: 'destructive',")
    expect(report.output).toContain("ringColor: 'destructive/20',")
    const postLint = lint(report.output)
    expect(postLint).toHaveLength(0)
  })
})
