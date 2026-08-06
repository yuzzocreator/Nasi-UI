import { Command } from 'commander'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createAddCommand } from './commands/add.js'
import { createDiffCommand } from './commands/diff.js'
import { createDoctorCommand } from './commands/doctor.js'
import { createInitCommand } from './commands/init.js'
import { createListCommand } from './commands/list.js'
import { createRemoveCommand } from './commands/remove.js'
import { createUpdateCommand } from './commands/update.js'
import { createTemplatesCommand } from './commands/templates.js'
import { createUpgradeCommand } from './commands/upgrade.js'
import { handleError } from './utils/logger.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

async function getVersion() {
  try {
    const pkg = JSON.parse(
      await readFile(join(__dirname, '..', 'package.json'), 'utf8'),
    ) as { version: string }
    return pkg.version
  } catch {
    return '0.0.0'
  }
}

async function main() {
  const version = await getVersion()

  const program = new Command()
    .name('nasiui')
    .description('NasiUI CLI — copy component source into your project')
    .version(version, '-v, --version', 'Show CLI version')

  program.addCommand(createInitCommand())
  program.addCommand(createAddCommand())
  program.addCommand(createRemoveCommand())
  program.addCommand(createUpdateCommand())
  program.addCommand(createDoctorCommand())
  program.addCommand(createTemplatesCommand())
  program.addCommand(createUpgradeCommand())
  program.addCommand(createDiffCommand())
  program.addCommand(createListCommand())

  program.showHelpAfterError(true)

  try {
    await program.parseAsync(process.argv)
  } catch (error) {
    handleError(error)
  }
}

main()
