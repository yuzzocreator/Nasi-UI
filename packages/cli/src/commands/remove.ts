import { Command } from 'commander'
import { unlink } from 'node:fs/promises'
import { join } from 'node:path'
import { existsSync } from 'node:fs'
import { loadConfig } from '../utils/config.js'
import { CLIError, handleError, logger } from '../utils/logger.js'
import { getRegistryItem, resolveRegistryName, resolveTargetPath } from '../utils/registry.js'

export function createRemoveCommand() {
  const command = new Command('remove')
    .description('Remove component files from your project')
    .argument('<components...>', 'Component names to remove')
    .option('--cwd <path>', 'Working directory', process.cwd())
    .action(async (components: string[], options: { cwd: string }) => {
      try {
        await runRemove(options.cwd, components)
      } catch (error) {
        handleError(error)
      }
    })

  return command
}

async function runRemove(cwd: string, names: string[]) {
  const config = await loadConfig(cwd)

  for (const name of names) {
    const key = resolveRegistryName(name)
    const item = getRegistryItem(key)

    if (!item) {
      throw new CLIError(
        `Unknown component: ${name}`,
        'Run `nasiui list` to see available components.',
      )
    }

    const relativePath = resolveTargetPath(item.target, config)
    const absolutePath = join(cwd, relativePath)

    if (!existsSync(absolutePath)) {
      logger.warn(`Not found: ${relativePath}`)
      continue
    }

    await unlink(absolutePath)
    logger.success(`Removed ${relativePath}`)
  }
}
