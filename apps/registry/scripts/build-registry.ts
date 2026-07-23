/**
 * Build registry JSON artifacts from packages/ui source files.
 *
 * Usage:
 *   pnpm registry:generate
 *   tsx scripts/build-registry.ts
 *
 * Output: public/r/*.json
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '../../..')
const UI_SRC = join(ROOT, 'packages/ui/src/components')
const OUTPUT_DIR = join(__dirname, '../public/r')

const UI_COMPONENTS = ['button', 'card', 'dialog', 'input'] as const
const BLOCK_COMPONENTS = ['hero', 'dashboard'] as const

interface RegistryFile {
  path: string
  content: string
  type: 'registry:ui' | 'registry:block'
}

interface RegistryItem {
  name: string
  type: 'registry:ui' | 'registry:block'
  description: string
  files: RegistryFile[]
}

function readComponentSource(name: string): string | null {
  const candidates = [
    join(UI_SRC, `${name}.tsx`),
    join(UI_SRC, 'blocks', `${name}.tsx`),
  ]

  for (const filePath of candidates) {
    try {
      return readFileSync(filePath, 'utf8')
    } catch {
      continue
    }
  }

  return null
}

function toRegistryPath(name: string, type: RegistryItem['type']): string {
  if (type === 'registry:block') {
    return `components/blocks/${name}.tsx`
  }
  return `components/ui/${name}.tsx`
}

function buildItem(name: string, type: RegistryItem['type'], description: string): RegistryItem | null {
  const content = readComponentSource(name)
  if (!content) {
    console.warn(`[build-registry] Skipping "${name}" — source not found in packages/ui`)
    return null
  }

  return {
    name,
    type,
    description,
    files: [
      {
        path: toRegistryPath(name, type),
        content,
        type,
      },
    ],
  }
}

function ensureOutputDir() {
  mkdirSync(OUTPUT_DIR, { recursive: true })
}

function writeItem(item: RegistryItem) {
  const outPath = join(OUTPUT_DIR, `${item.name}.json`)
  writeFileSync(outPath, `${JSON.stringify(item, null, 2)}\n`, 'utf8')
  console.log(`[build-registry] Wrote ${relative(ROOT, outPath)}`)
}

function writeIndex(items: RegistryItem[]) {
  const index = {
    name: 'nasiui',
    homepage: 'https://nasiui.dev',
    items: items.map(({ name, type, description }) => ({ name, type, description })),
  }
  const outPath = join(OUTPUT_DIR, 'index.json')
  writeFileSync(outPath, `${JSON.stringify(index, null, 2)}\n`, 'utf8')
  console.log(`[build-registry] Wrote ${relative(ROOT, outPath)} (${items.length} items)`)
}

function main() {
  ensureOutputDir()

  const items: RegistryItem[] = []

  for (const name of UI_COMPONENTS) {
    const item = buildItem(name, 'registry:ui', `NasiUI ${name} component`)
    if (item) items.push(item)
  }

  for (const name of BLOCK_COMPONENTS) {
    const item = buildItem(name, 'registry:block', `NasiUI ${name} block`)
    if (item) items.push(item)
  }

  if (items.length === 0) {
    console.error('[build-registry] No items generated. Check packages/ui/src/components.')
    process.exit(1)
  }

  for (const item of items) {
    writeItem(item)
  }

  writeIndex(items)

  const existing = readdirSync(OUTPUT_DIR)
  console.log(`[build-registry] Done. ${existing.length} files in public/r/`)
}

main()
