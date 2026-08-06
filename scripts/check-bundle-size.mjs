#!/usr/bin/env node
/**
 * Fails if built package bundles exceed budgets (bytes, uncompressed ESM).
 * Run after `pnpm build`.
 */
import { readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const budgets = [
  { name: '@nasiui/utils', dir: 'packages/utils/dist', maxBytes: 10_000 },
  { name: '@nasiui/hooks', dir: 'packages/hooks/dist', maxBytes: 25_000 },
  { name: '@nasiui/cli', dir: 'packages/cli/dist', maxBytes: 120_000, match: /^index\.js$/ },
  { name: '@nasiui/ui', dir: 'packages/ui/dist', maxBytes: 450_000, match: /^index\.js$/ },
]

function sizeOf(dir, match) {
  if (!existsSync(dir)) {
    throw new Error(`Missing build output: ${dir}. Run pnpm build first.`)
  }

  let total = 0
  for (const entry of readdirSync(dir)) {
    if (match && !match.test(entry)) continue
    if (!match && !entry.endsWith('.js')) continue
    if (entry.endsWith('.map') || entry.endsWith('.d.ts')) continue
    const path = join(dir, entry)
    const st = statSync(path)
    if (st.isFile() && entry.endsWith('.js')) total += st.size
  }
  return total
}

let failed = false

for (const budget of budgets) {
  const bytes = sizeOf(budget.dir, budget.match)
  const kb = (bytes / 1024).toFixed(1)
  const maxKb = (budget.maxBytes / 1024).toFixed(1)
  const ok = bytes <= budget.maxBytes
  const mark = ok ? '✓' : '✗'
  console.log(`${mark} ${budget.name}: ${kb} KB (budget ${maxKb} KB)`)
  if (!ok) failed = true
}

if (failed) {
  console.error('\nBundle size budget exceeded.')
  process.exit(1)
}

console.log('\nAll bundle budgets passed.')
