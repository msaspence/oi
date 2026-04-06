import { createElement, Fragment } from 'react'
import { describe, expect, it } from 'vitest'

import { isReactNode } from './isReactNode.ts'

describe('isReactNode', () => {
  describe('when passed primitive values that are valid ReactNodes', () => {
    it('returns true for null', () => {
      expect.assertions(1)
      expect(isReactNode(null)).toBe(true)
    })

    it('returns true for undefined', () => {
      expect.assertions(1)
      expect(isReactNode(undefined)).toBe(true)
    })

    it('returns true for boolean values', () => {
      expect.assertions(2)
      expect(isReactNode(true)).toBe(true)
      expect(isReactNode(false)).toBe(true)
    })

    it('returns true for strings', () => {
      expect.assertions(3)
      expect(isReactNode('')).toBe(true)
      expect(isReactNode('hello')).toBe(true)
      expect(isReactNode('React Node')).toBe(true)
    })

    it('returns true for numbers', () => {
      expect.assertions(4)
      expect(isReactNode(0)).toBe(true)
      expect(isReactNode(42)).toBe(true)
      expect(isReactNode(-1)).toBe(true)
      expect(isReactNode(3.14)).toBe(true)
    })
  })

  describe('when passed React elements', () => {
    it('returns true for basic React elements', () => {
      expect.assertions(3)
      expect(isReactNode(createElement('div'))).toBe(true)
      expect(isReactNode(createElement('span', null, 'content'))).toBe(true)
      expect(
        isReactNode(createElement('button', { onClick: () => void 0 })),
      ).toBe(true)
    })

    it('returns true for React elements with children', () => {
      expect.assertions(2)
      const elementWithChildren = createElement(
        'div',
        null,
        createElement('span', null, 'child'),
        'text node',
      )
      expect(isReactNode(elementWithChildren)).toBe(true)

      const nestedElement = createElement(
        'div',
        null,
        createElement(
          'ul',
          null,
          createElement('li', null, 'item 1'),
          createElement('li', null, 'item 2'),
        ),
      )
      expect(isReactNode(nestedElement)).toBe(true)
    })
  })

  describe('React fragments', () => {
    it('returns true for React fragments', () => {
      expect.assertions(3)
      expect(isReactNode(createElement(Fragment))).toBe(true)
      expect(isReactNode(createElement(Fragment, null, 'text'))).toBe(true)
      expect(
        isReactNode(
          createElement(
            Fragment,
            null,
            createElement('div', null, 'content'),
            'more text',
          ),
        ),
      ).toBe(true)
    })

    it('returns true for fragments with complex children', () => {
      expect.assertions(1)
      const complexFragment = createElement(
        Fragment,
        null,
        createElement('div', null, 'first'),
        null,
        createElement('span', null, 'second'),
        42,
        [createElement('p', null, 'third')],
      )
      expect(isReactNode(complexFragment)).toBe(true)
    })
  })

  describe('arrays of ReactNodes', () => {
    it('returns true for arrays containing valid ReactNodes', () => {
      expect.assertions(4)
      expect(isReactNode([])).toBe(true)
      expect(isReactNode(['hello', 'world'])).toBe(true)
      expect(isReactNode([1, 2, 3])).toBe(true)
      expect(isReactNode([null, undefined, true, false])).toBe(true)
    })

    it('returns true for arrays with mixed valid ReactNodes', () => {
      expect.assertions(2)
      const mixedArray = [
        'text',
        42,
        createElement('div', null, 'element'),
        null,
        true,
        createElement(Fragment, null, 'fragment'),
      ]
      expect(isReactNode(mixedArray)).toBe(true)

      const nestedArray = [
        ['nested', 'strings'],
        [createElement('span', null, 'nested element')],
        [null, undefined],
      ]
      expect(isReactNode(nestedArray)).toBe(true)
    })

    it('returns false for arrays containing invalid ReactNodes', () => {
      expect.assertions(4)
      expect(isReactNode([{}])).toBe(false)
      expect(isReactNode(['valid', {}])).toBe(false)
      expect(isReactNode([new Date()])).toBe(false)
      expect(isReactNode([1, 2, { invalid: 'object' }])).toBe(false)
    })
  })

  describe('invalid values that are not ReactNodes', () => {
    it('returns false for plain objects', () => {
      expect.assertions(3)
      expect(isReactNode({})).toBe(false)
      expect(isReactNode({ key: 'value' })).toBe(false)
      expect(isReactNode({ type: 'not-fragment' })).toBe(false)
    })

    it('returns false for functions', () => {
      expect.assertions(2)
      expect(isReactNode(() => 'not a react node')).toBe(false)
      expect(
        isReactNode(function namedFunction() {
          return 'also not a react node'
        }),
      ).toBe(false)
    })

    it('returns false for Date objects', () => {
      expect.assertions(1)
      expect(isReactNode(new Date())).toBe(false)
    })

    it('returns false for Map and Set objects', () => {
      expect.assertions(2)
      expect(isReactNode(new Map())).toBe(false)
      expect(isReactNode(new Set())).toBe(false)
    })

    it('returns false for RegExp objects', () => {
      expect.assertions(1)
      expect(isReactNode(/pattern/)).toBe(false)
    })

    it('returns false for Error objects', () => {
      expect.assertions(1)
      expect(isReactNode(new Error('test'))).toBe(false)
    })

    it('returns false for symbols', () => {
      expect.assertions(1)
      expect(isReactNode(Symbol('test'))).toBe(false)
    })

    it('returns false for BigInt values', () => {
      expect.assertions(1)
      expect(isReactNode(BigInt(123))).toBe(false)
    })
  })

  describe('edge cases', () => {
    it('handles deeply nested arrays', () => {
      expect.assertions(2)
      const deeplyNested = [[[['deep string']]]]
      expect(isReactNode(deeplyNested)).toBe(true)

      const deeplyNestedWithInvalid = [[[['valid'], [{}]]]]
      expect(isReactNode(deeplyNestedWithInvalid)).toBe(false)
    })

    it('handles fragments with invalid children', () => {
      expect.assertions(1)
      const fragmentWithInvalidChild = {
        type: Fragment,
        props: { children: { invalid: 'object' } },
      }
      expect(isReactNode(fragmentWithInvalidChild)).toBe(false)
    })

    it('handles fragments with no children', () => {
      expect.assertions(1)
      const fragmentWithoutChildren = { type: Fragment, props: {} }
      expect(isReactNode(fragmentWithoutChildren)).toBe(true)
    })

    it('handles large arrays efficiently', () => {
      expect.assertions(2)
      const largeValidArray = Array(1000).fill('valid')
      expect(isReactNode(largeValidArray)).toBe(true)

      const largeInvalidArray = Array(999).fill('valid').concat([{}])
      expect(isReactNode(largeInvalidArray)).toBe(false)
    })
  })
})
