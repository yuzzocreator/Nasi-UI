export type RegistryItemType = 'registry:ui' | 'registry:block'

export interface RegistryFile {
  path: string
  content: string
  type: RegistryItemType
}

export interface RegistryItem {
  name: string
  type: RegistryItemType
  description: string
  dependencies?: string[]
  registryDependencies?: string[]
  files: RegistryFile[]
}

export interface RegistryIndexItem {
  name: string
  type: RegistryItemType
  description: string
}

export interface RegistryIndex {
  name: string
  homepage: string
  items: RegistryIndexItem[]
}

export const REGISTRY_SCHEMA = 'https://nasiui.dev/schema/registry.json'
