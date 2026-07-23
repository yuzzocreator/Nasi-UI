import { describe, expect, it } from 'vitest'
import { cn, toKebabCase, toPascalCase, capitalize } from './index'

describe('cn', () => {
  it('merges class names and resolves conflicts', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4')
  })
})

describe('case helpers', () => {
  it('converts to kebab and pascal case', () => {
    expect(toKebabCase('HelloWorld')).toBe('hello-world')
    expect(toPascalCase('hello-world')).toBe('HelloWorld')
    expect(capitalize('nasi')).toBe('Nasi')
  })
})
