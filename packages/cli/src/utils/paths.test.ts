import { describe, expect, it } from 'vitest'
import { resolve } from 'node:path'
import { assertPathWithinCwd, assertSafeRelativePath } from './paths.js'
import { CLIError } from './logger.js'

describe('assertSafeRelativePath', () => {
  it('allows normal relative paths', () => {
    expect(assertSafeRelativePath('components/ui/button.tsx')).toBe('components/ui/button.tsx')
  })

  it('rejects parent traversal segments', () => {
    expect(() => assertSafeRelativePath('../etc/passwd')).toThrow(CLIError)
    expect(() => assertSafeRelativePath('components/../../secret')).toThrow(CLIError)
  })

  it('rejects absolute paths', () => {
    expect(() => assertSafeRelativePath('/tmp/evil.tsx')).toThrow(CLIError)
  })
})

describe('assertPathWithinCwd', () => {
  const cwd = resolve('/tmp/nasiui-project')

  it('allows paths inside cwd', () => {
    const inside = resolve(cwd, 'components/ui/button.tsx')
    expect(assertPathWithinCwd(cwd, inside)).toBe(inside)
  })

  it('rejects paths that escape cwd', () => {
    const outside = resolve(cwd, '../outside/file.tsx')
    expect(() => assertPathWithinCwd(cwd, outside)).toThrow(CLIError)
  })
})
