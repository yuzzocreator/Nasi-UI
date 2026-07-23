import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export type ProjectFramework = 'nextjs' | 'vite' | 'react' | 'unknown'
export type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun'

export interface ProjectInfo {
  framework: ProjectFramework
  cwd: string
  hasTypeScript: boolean
  srcDir: string | null
  appDir: boolean
  cssPath: string | null
}

export function detectPackageManager(cwd: string): PackageManager {
  if (process.env.npm_config_user_agent?.startsWith('pnpm')) return 'pnpm'
  if (process.env.npm_config_user_agent?.startsWith('yarn')) return 'yarn'
  if (process.env.npm_config_user_agent?.startsWith('bun')) return 'bun'

  if (existsSync(join(cwd, 'pnpm-lock.yaml'))) return 'pnpm'
  if (existsSync(join(cwd, 'yarn.lock'))) return 'yarn'
  if (existsSync(join(cwd, 'bun.lockb')) || existsSync(join(cwd, 'bun.lock'))) return 'bun'
  return 'npm'
}

export async function detectProject(cwd: string): Promise<ProjectInfo> {
  const pkgPath = join(cwd, 'package.json')
  let framework: ProjectFramework = 'unknown'
  let hasTypeScript = existsSync(join(cwd, 'tsconfig.json'))

  if (existsSync(pkgPath)) {
    const pkg = JSON.parse(await readFile(pkgPath, 'utf8')) as {
      dependencies?: Record<string, string>
      devDependencies?: Record<string, string>
    }
    const deps = { ...pkg.dependencies, ...pkg.devDependencies }

    if (deps.next) framework = 'nextjs'
    else if (deps.vite) framework = 'vite'
    else if (deps.react) framework = 'react'
  }

  const appDir = existsSync(join(cwd, 'app')) || existsSync(join(cwd, 'src', 'app'))
  const srcDir = existsSync(join(cwd, 'src')) ? 'src' : null

  let cssPath: string | null = null
  const cssCandidates = [
    join(cwd, 'app', 'globals.css'),
    join(cwd, 'src', 'app', 'globals.css'),
    join(cwd, 'src', 'index.css'),
    join(cwd, 'src', 'styles', 'globals.css'),
  ]

  for (const candidate of cssCandidates) {
    if (existsSync(candidate)) {
      cssPath = candidate.replace(cwd + '\\', '').replace(cwd + '/', '')
      break
    }
  }

  return {
    framework,
    cwd,
    hasTypeScript,
    srcDir,
    appDir,
    cssPath,
  }
}

export async function readTsConfigPaths(cwd: string): Promise<Record<string, string[]>> {
  const tsconfigPath = join(cwd, 'tsconfig.json')
  if (!existsSync(tsconfigPath)) return {}

  const raw = JSON.parse(await readFile(tsconfigPath, 'utf8')) as {
    compilerOptions?: { paths?: Record<string, string[]> }
  }

  return raw.compilerOptions?.paths ?? {}
}

export function getNodeVersion(): string {
  return process.version
}

export function isNodeVersionSupported(minMajor = 18): boolean {
  const match = process.version.match(/^v(\d+)/)
  if (!match) return false
  return Number.parseInt(match[1]!, 10) >= minMajor
}
