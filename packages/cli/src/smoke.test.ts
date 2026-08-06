import { describe, expect, it } from 'vitest'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const cliBin = join(root, 'dist', 'index.js')

describe('CLI smoke', () => {
  it('lists available components', () => {
    const result = spawnSync(process.execPath, [cliBin, 'list'], {
      encoding: 'utf8',
      cwd: root,
      env: process.env,
    })

    expect(result.error).toBeUndefined()
    expect(result.status, result.stderr || result.stdout).toBe(0)
    expect(result.stdout).toContain('Available components')
    expect(result.stdout).toContain('button')
    expect(result.stdout).toContain('metric-card')
  })

  it('prints help', () => {
    const result = spawnSync(process.execPath, [cliBin, '--help'], {
      encoding: 'utf8',
      cwd: root,
      env: process.env,
    })

    expect(result.status, result.stderr || result.stdout).toBe(0)
    expect(result.stdout).toMatch(/Usage|nasiui/i)
  })
})
