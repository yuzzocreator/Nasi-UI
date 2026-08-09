#!/usr/bin/env node
/**
 * Validates publishable packages without uploading to npm.
 * Usage: pnpm publish:dry-run
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const packagesDir = join(process.cwd(), 'packages')
const publishable = [
  'ui',
  'cli',
  'hooks',
  'utils',
  'themes',
  'animations',
  'icons',
  'templates',
  'ai',
]

let failed = false

function fail(msg) {
  console.error(`✗ ${msg}`)
  failed = true
}

function ok(msg) {
  console.log(`✓ ${msg}`)
}

for (const name of publishable) {
  const dir = join(packagesDir, name)
  const pkgPath = join(dir, 'package.json')
  if (!existsSync(pkgPath)) {
    fail(`missing package.json: packages/${name}`)
    continue
  }

  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))

  if (pkg.private === true) {
    fail(`${pkg.name} is private and cannot publish`)
    continue
  }

  if (!pkg.name?.startsWith('@nasiui/')) {
    fail(`${pkg.name || name} must use @nasiui scope`)
  }

  if (!pkg.publishConfig || pkg.publishConfig.access !== 'public') {
    fail(`${pkg.name} missing publishConfig.access=public`)
  }

  if (!pkg.repository?.url) {
    fail(`${pkg.name} missing repository.url`)
  }

  if (!pkg.license) {
    fail(`${pkg.name} missing license`)
  }

  const dist = join(dir, 'dist')
  if (!existsSync(dist)) {
    fail(`${pkg.name} missing dist/ — run pnpm build first`)
    continue
  }

  const files = readdirSync(dist)
  const hasJs = files.some((f) => f.endsWith('.js'))
  if (!hasJs) {
    fail(`${pkg.name} dist/ has no .js output`)
  }

  if (pkg.name === '@nasiui/cli') {
    const bin = join(dist, 'index.js')
    if (!existsSync(bin)) fail(`${pkg.name} missing dist/index.js bin entry`)
    const templates = join(dist, 'templates')
    if (!existsSync(templates) || !statSync(templates).isDirectory()) {
      fail(`${pkg.name} missing dist/templates (run CLI build copy step)`)
    }
  }

  ok(`${pkg.name}@${pkg.version}`)
}

if (failed) {
  console.error('\nPublish dry-run failed.')
  process.exit(1)
}

console.log('\nPublish dry-run passed. Next: create npm org + npm login + pnpm release')
console.log('See PUBLISH.md')
