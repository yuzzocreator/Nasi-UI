import { Command } from 'commander'
import ora from 'ora'
import { loadConfig } from '../utils/config.js'
import { detectPackageManager } from '../utils/detect.js'
import { writeRegistryItem } from '../utils/install.js'
import { CLIError, handleError, logger } from '../utils/logger.js'
import { runPackageManager } from '../utils/package-manager.js'
import {
  BASE_DEPENDENCIES,
  collectDependencies,
  getRegistryItem,
  resolveRegistryDependencies,
  resolveRegistryName,
} from '../utils/registry.js'

export function createAddCommand() {
  const command = new Command('add')
    .description('Add component(s) to your project')
    .argument('[components...]', 'Component names to add')
    .option('--cwd <path>', 'Working directory', process.cwd())
    .option('-o, --overwrite', 'Overwrite existing files', false)
    .option('-y, --yes', 'Skip confirmation', false)
    .action(async (components: string[], options: { cwd: string; overwrite: boolean }) => {
      try {
        if (components.length === 0) {
          throw new CLIError(
            'Please specify at least one component.',
            'Run `nasiui list` to see available components.',
          )
        }
        await runAdd(options.cwd, components, options.overwrite)
      } catch (error) {
        handleError(error)
      }
    })

  return command
}

export async function runAdd(cwd: string, names: string[], overwrite: boolean) {
  const config = await loadConfig(cwd)
  const pm = detectPackageManager(cwd)

  const resolvedNames = names.map(resolveRegistryName)
  const unknown = resolvedNames.filter((name) => !getRegistryItem(name))

  if (unknown.length > 0) {
    throw new CLIError(
      `Unknown component(s): ${unknown.join(', ')}`,
      'Run `nasiui list` to see available components.',
    )
  }

  const items = resolveRegistryDependencies(resolvedNames)
  logger.title(`Adding ${items.map((i) => i.name).join(', ')}`)

  const spinner = ora('Writing component files').start()
  const written: string[] = []

  for (const item of items) {
    spinner.text = `Adding ${item.name}...`
    const result = await writeRegistryItem(cwd, item, config, { overwrite })
    if (result.created || overwrite) written.push(result.path)
  }

  spinner.succeed(`Added ${written.length} file(s)`)

  const deps = [...new Set([...BASE_DEPENDENCIES, ...collectDependencies(items)])]
  const installSpinner = ora('Installing dependencies').start()

  try {
    await runPackageManager(pm, deps, cwd)
    installSpinner.succeed('Dependencies installed')
  } catch {
    installSpinner.warn('Some dependencies may need manual installation')
    logger.dim(`  ${deps.join(', ')}`)
  }

  logger.break()
  logger.success('Done!')
}
