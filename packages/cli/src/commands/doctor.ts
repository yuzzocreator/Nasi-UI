import { Command } from 'commander'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import pc from 'picocolors'
import {
  detectPackageManager,
  detectProject,
  getNodeVersion,
  isNodeVersionSupported,
  readTsConfigPaths,
} from '../utils/detect.js'
import { getConfigPath, loadConfig } from '../utils/config.js'
import { handleError, logger } from '../utils/logger.js'

export function createDoctorCommand() {
  const command = new Command('doctor')
    .description('Diagnose your NasiUI setup')
    .option('--cwd <path>', 'Working directory', process.cwd())
    .action(async (options: { cwd: string }) => {
      try {
        await runDoctor(options.cwd)
      } catch (error) {
        handleError(error)
      }
    })

  return command
}

async function runDoctor(cwd: string) {
  logger.title('NasiUI Doctor')
  let issues = 0

  const check = (ok: boolean, label: string, fix?: string) => {
    if (ok) {
      console.log(pc.green('  ✔'), label)
    } else {
      console.log(pc.red('  ✖'), label)
      if (fix) console.log(pc.dim(`    → ${fix}`))
      issues++
    }
  }

  check(isNodeVersionSupported(18), `Node.js ${getNodeVersion()} (>=18 required)`)

  const pm = detectPackageManager(cwd)
  check(true, `Package manager: ${pm}`)

  const project = await detectProject(cwd)
  check(
    project.framework !== 'unknown',
    `Framework: ${project.framework}`,
    'Install Next.js, Vite, or React',
  )

  check(existsSync(getConfigPath(cwd)), 'components.json exists', 'Run `nasiui init`')

  if (existsSync(getConfigPath(cwd))) {
    try {
      const config = await loadConfig(cwd)
      check(true, 'components.json is valid')

      const cssPath = join(cwd, config.tailwind.css)
      check(
        existsSync(cssPath),
        `Tailwind CSS file: ${config.tailwind.css}`,
        'Create or update the CSS path in components.json',
      )

      const utilsPath = join(cwd, config.aliases.utils.replace(/^@\//, '') + '.ts')
      check(
        existsSync(utilsPath),
        `Utils file: ${config.aliases.utils}`,
        'Run `nasiui init` or create lib/utils.ts',
      )

      const paths = await readTsConfigPaths(cwd)
      const hasAlias = Object.keys(paths).some((key) => key.startsWith('@/'))
      check(
        hasAlias || project.framework === 'vite',
        'tsconfig path aliases (@/*)',
        'Add `"paths": { "@/*": ["./*"] }` to tsconfig.json',
      )
    } catch (error) {
      check(
        false,
        'components.json is valid',
        error instanceof Error ? error.message : 'Fix components.json',
      )
    }
  }

  check(existsSync(join(cwd, 'package.json')), 'package.json exists')

  logger.break()
  if (issues === 0) {
    logger.success('Everything looks good!')
  } else {
    logger.warn(`Found ${issues} issue(s).`)
    process.exitCode = 1
  }
}
