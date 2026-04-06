import { describe, expect, it } from 'vitest'

import { hasProperty } from './hasProperty.ts'

describe('hasProperty', () => {
  it('returns true if the object has the specified property', () => {
    const obj = { a: 1, b: 2 }
    expect(hasProperty(obj, 'a')).toBe(true)
  })

  it('return false when the property is not found', () => {
    const obj = { a: 1, b: 2 }
    expect(hasProperty(obj, 'c')).toBe(false)
  })

  it('returns true if the object has all specified properties', () => {
    const obj = { a: 1, b: 2, c: 3 }
    expect(hasProperty(obj, 'a', 'b')).toBe(true)
  })

  it('return false if the object does not have all the specified property', () => {
    const obj = { a: 1, b: 2 }
    expect(hasProperty(obj, 'c')).toBe(false)
  })

  it('return false if the value is not an object', () => {
    expect(hasProperty('string', 'a')).toBe(false)
    expect(hasProperty(1234, 'a')).toBe(false)
    expect(hasProperty(null, 'a')).toBe(false)
    expect(hasProperty(undefined, 'a')).toBe(false)
    expect(hasProperty([], 'a')).toBe(false)
  })
})
