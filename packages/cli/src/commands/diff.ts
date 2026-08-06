import { Command } from 'commander'
import pc from 'picocolors'
import { loadConfig } from '../utils/config.js'
import { readLocalComponent } from '../utils/install.js'
import { CLIError, handleError, logger } from '../utils/logger.js'
import { getRegistryItem, resolveRegistryName, resolveTargetPath } from '../utils/registry.js'
import { getTransformedTemplate } from '../utils/transform.js'

export function createDiffCommand() {
  const command = new Command('diff')
    .description('Show if local component differs from registry')
    .argument('<name>', 'Component name')
    .option('--cwd <path>', 'Working directory', process.cwd())
    .action(async (name: string, options: { cwd: string }) => {
      try {
        await runDiff(options.cwd, name)
      } catch (error) {
        handleError(error)
      }
    })

  return command
}

function normalize(content: string) {
  return content.replace(/\r\n/g, '\n').trim()
}

async function runDiff(cwd: string, name: string) {
  const config = await loadConfig(cwd)
  const key = resolveRegistryName(name)
  const item = getRegistryItem(key)

  if (!item) {
    throw new CLIError(
      `Unknown component: ${name}`,
      'Run `nasiui list` to see available components.',
    )
  }

  const relativePath = resolveTargetPath(item.target, config)
  const local = await readLocalComponent(cwd, item, config)

  if (!local) {
    logger.warn(`Component not installed: ${relativePath}`)
    logger.dim('Run `nasiui add ' + item.name + '` to install it.')
    return
  }

  const registry = await getTransformedTemplate(item.template, config)
  const same = normalize(local) === normalize(registry)

  logger.title(`Diff: ${item.name}`)
  console.log(`  Path: ${pc.dim(relativePath)}`)

  if (same) {
    logger.success('Local file matches registry template.')
  } else {
    logger.warn('Local file differs from registry template.')
    const localLines = local.split('\n').length
    const registryLines = registry.split('\n').length
    console.log(`  Local lines:    ${localLines}`)
    console.log(`  Registry lines: ${registryLines}`)
    logger.dim('  Run `nasiui update ' + item.name + '` to sync from registry.')
  }
}
