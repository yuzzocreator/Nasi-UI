import { Command } from 'commander'
import pc from 'picocolors'
import { listScaffoldTemplates } from '../utils/scaffold.js'
import { handleError, logger } from '../utils/logger.js'

export function createTemplatesCommand() {
  const command = new Command('templates')
    .description('List available project templates')
    .action(() => {
      try {
        const templates = listScaffoldTemplates()
        logger.title('NasiUI templates')
        for (const template of templates) {
          const badge = template.scaffold ? pc.green('scaffold') : pc.dim('metadata')
          logger.info(`${pc.bold(template.id)} — ${template.name} [${badge}]`)
        }
        logger.break()
        logger.dim('Usage: nasiui init --template saas')
      } catch (error) {
        handleError(error)
      }
    })

  return command
}
