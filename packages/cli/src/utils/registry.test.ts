import { describe, expect, it } from 'vitest'
import {
  getRegistryItem,
  resolveRegistryDependencies,
  resolveRegistryName,
  listRegistryItems,
} from './registry.js'

describe('CLI registry', () => {
  it('normalizes component names', () => {
    expect(resolveRegistryName(' Number-Input ')).toBe('number-input')
  })

  it('resolves known components', () => {
    expect(getRegistryItem('button')?.name).toBe('button')
    expect(getRegistryItem('metric-card')?.template).toBe('metric-card.tsx')
  })

  it('pulls registry dependencies for combobox', () => {
    const items = resolveRegistryDependencies(['combobox'])
    const names = items.map((item) => item.name)
    expect(names).toContain('combobox')
    expect(names).toContain('button')
    expect(names).toContain('popover')
  })

  it('lists ui components', () => {
    const ui = listRegistryItems('ui')
    expect(ui.length).toBeGreaterThan(20)
  })
})
