import { Command } from 'commander'
import ora from 'ora'
import { loadConfig } from '../utils/config.js'
import { handleError, logger } from '../utils/logger.js'
import { writeRegistryItem } from '../utils/install.js'
import {
  getRegistryItem,
  listRegistryItems,
  resolveRegistryDependencies,
  resolveRegistryName,
} from '../utils/registry.js'
import { CLIError } from '../utils/logger.js'

export function createUpdateCommand() {
  const command = new Command('update')
    .description('Update components from the registry')
    .argument('[components...]', 'Component names to update (all installed if omitted)')
    .option('--cwd <path>', 'Working directory', process.cwd())
    .action(async (components: string[], options: { cwd: string }) => {
      try {
        await runUpdate(options.cwd, components)
      } catch (error) {
        handleError(error)
      }
    })

  return command
}

async function runUpdate(cwd: string, names: string[]) {
  const config = await loadConfig(cwd)

  let items = names.length
    ? resolveRegistryDependencies(names.map(resolveRegistryName))
    : listRegistryItems()

  if (names.length > 0) {
    const unknown = names.map(resolveRegistryName).filter((n) => !getRegistryItem(n))
    if (unknown.length > 0) {
      throw new CLIError(`Unknown component(s): ${unknown.join(', ')}`)
    }
  }

  const spinner = ora('Updating components').start()
  let updated = 0

  for (const item of items) {
    spinner.text = `Updating ${item.name}...`
    const result = await writeRegistryItem(cwd, item, config, { overwrite: true })
    if (result.path) updated++
  }

  spinner.succeed(`Updated ${updated} component(s)`)
  logger.success('Done!')
}
