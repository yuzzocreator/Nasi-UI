import { Command } from 'commander'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import pc from 'picocolors'
import { detectPackageManager } from '../utils/detect.js'
import { getRunCommand } from '../utils/package-manager.js'
import { handleError, logger } from '../utils/logger.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

export function createUpgradeCommand() {
  const command = new Command('upgrade')
    .description('Upgrade the NasiUI CLI')
    .option('--cwd <path>', 'Working directory', process.cwd())
    .action(async (options: { cwd: string }) => {
      try {
        await runUpgrade(options.cwd)
      } catch (error) {
        handleError(error)
      }
    })

  return command
}

async function runUpgrade(cwd: string) {
  const pm = detectPackageManager(cwd)
  const pkgPath = join(__dirname, '..', 'package.json')
  const pkg = JSON.parse(await readFile(pkgPath, 'utf8')) as { name: string; version: string }

  logger.title('Upgrade NasiUI CLI')
  logger.info(`Current CLI version: ${pc.bold(pkg.version)}`)
  logger.break()

  const globalInstall = {
    pnpm: 'pnpm add -g @nasiui/cli@latest',
    npm: 'npm install -g @nasiui/cli@latest',
    yarn: 'yarn global add @nasiui/cli@latest',
    bun: 'bun add -g @nasiui/cli@latest',
  }[pm]

  const localInstall = {
    pnpm: 'pnpm add -D @nasiui/cli@latest',
    npm: 'npm install --save-dev @nasiui/cli@latest',
    yarn: 'yarn add -D @nasiui/cli@latest',
    bun: 'bun add -d @nasiui/cli@latest',
  }[pm]

  console.log(pc.bold('Global upgrade:'))
  console.log(`  ${globalInstall}`)
  logger.break()
  console.log(pc.bold('Project upgrade:'))
  console.log(`  ${localInstall}`)
  logger.break()
  console.log(pc.bold('Monorepo (from root):'))
  console.log(`  ${getRunCommand(pm, 'cli')}  # after pnpm install`)
  logger.break()
  logger.dim('Visit https://nasiui.com/docs/cli for release notes.')
}
