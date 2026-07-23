import { Command } from 'commander'
import pc from 'picocolors'
import { handleError, logger } from '../utils/logger.js'
import { listRegistryItems, type RegistryItemType } from '../utils/registry.js'

export function createListCommand() {
  const command = new Command('list')
    .description('List available components')
    .option('--cwd <path>', 'Working directory', process.cwd())
    .option(
      '-t, --type <type>',
      'Filter by type (ui, block, community)',
    )
    .action(async (options: { type?: string }) => {
      try {
        runList(options.type as RegistryItemType | undefined)
      } catch (error) {
        handleError(error)
      }
    })

  return command
}

function runList(type?: RegistryItemType) {
  const validTypes: RegistryItemType[] = ['ui', 'block', 'community']
  if (type && !validTypes.includes(type)) {
    logger.error(`Invalid type: ${type}. Use ui, block, or community.`)
    process.exit(1)
  }

  const items = listRegistryItems(type)

  logger.title(type ? `Available ${type} components` : 'Available components')

  const grouped = {
    ui: items.filter((i) => i.type === 'ui'),
    block: items.filter((i) => i.type === 'block'),
    community: items.filter((i) => i.type === 'community'),
  }

  for (const [group, groupItems] of Object.entries(grouped)) {
    if (groupItems.length === 0) continue
    if (type && group !== type) continue

    console.log(pc.bold(`  ${group}`))
    for (const item of groupItems) {
      const deps =
        item.registryDependencies.length > 0
          ? pc.dim(` (requires: ${item.registryDependencies.join(', ')})`)
          : ''
      console.log(`    ${pc.cyan(item.name)}${deps}`)
      console.log(pc.dim(`      ${item.description}`))
    }
    console.log()
  }

  logger.dim(`Total: ${items.length} component(s)`)
  logger.dim('Usage: nasiui add button dialog')
}
