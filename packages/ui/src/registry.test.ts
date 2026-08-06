import { describe, expect, it } from 'vitest'
import {
  COMPONENT_REGISTRY,
  getComponentsByCategory,
  getRegistryEntry,
} from './registry'

describe('COMPONENT_REGISTRY', () => {
  it('contains Button as a form component', () => {
    const button = getRegistryEntry('Button')
    expect(button).toBeDefined()
    expect(button?.category).toBe('form')
  })

  it('lists multiple form components', () => {
    const form = getComponentsByCategory('form')
    expect(form.length).toBeGreaterThan(10)
  })

  it('marks newly shipped components as stable', () => {
    const names = ['NumberInput', 'MetricCard', 'ConfirmDialog', 'Banner']
    for (const name of names) {
      expect(getRegistryEntry(name)?.status).toBe('stable')
    }
  })

  it('has unique component names', () => {
    const names = COMPONENT_REGISTRY.map((entry) => entry.name)
    expect(new Set(names).size).toBe(names.length)
  })
})
