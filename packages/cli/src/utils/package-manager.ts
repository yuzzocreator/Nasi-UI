import { spawn } from 'node:child_process'
import type { PackageManager } from './detect.js'
import { CLIError } from './logger.js'

export function getInstallCommand(pm: PackageManager, packages: string[], dev = false): string[] {
  switch (pm) {
    case 'pnpm':
      return dev ? ['pnpm', 'add', '-D', ...packages] : ['pnpm', 'add', ...packages]
    case 'yarn':
      return dev ? ['yarn', 'add', '-D', ...packages] : ['yarn', 'add', ...packages]
    case 'bun':
      return dev ? ['bun', 'add', '-d', ...packages] : ['bun', 'add', ...packages]
    default:
      return dev
        ? ['npm', 'install', '--save-dev', ...packages]
        : ['npm', 'install', '--save', ...packages]
  }
}

export async function runPackageManager(
  pm: PackageManager,
  packages: string[],
  cwd: string,
  dev = false,
): Promise<void> {
  if (packages.length === 0) return

  const args = getInstallCommand(pm, packages, dev).slice(1)
  const command = pm === 'npm' ? 'npm' : pm

  await new Promise<void>((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: 'inherit',
      shell: false,
    })

    child.on('error', reject)
    child.on('close', (code) => {
      if (code === 0) resolve()
      else reject(new CLIError(`Failed to install packages with ${pm}.`))
    })
  })
}

export function getRunCommand(pm: PackageManager, script: string): string {
  switch (pm) {
    case 'pnpm':
      return `pnpm ${script}`
    case 'yarn':
      return `yarn ${script}`
    case 'bun':
      return `bun run ${script}`
    default:
      return `npm run ${script}`
  }
}
