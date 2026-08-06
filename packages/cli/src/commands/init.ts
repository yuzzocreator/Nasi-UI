import { Command } from 'commander'
import * as p from '@clack/prompts'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import pc from 'picocolors'
import ora from 'ora'
import {
  componentsConfigSchema,
  getConfigPath,
  saveConfig,
  type ComponentsConfig,
} from '../utils/config.js'
import { detectPackageManager, detectProject } from '../utils/detect.js'
import { CLIError, handleError, logger } from '../utils/logger.js'
import { runPackageManager } from '../utils/package-manager.js'
import { BASE_DEPENDENCIES } from '../utils/registry.js'
import { isScaffoldTemplate, scaffoldTemplate } from '../utils/scaffold.js'
import { getTransformedTemplate } from '../utils/transform.js'
import { runAdd } from './add.js'

const DEFAULT_CSS_VARS = `
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 3.9%;
    --card: 0 0% 100%;
    --card-foreground: 0 0% 3.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 3.9%;
    --primary: 0 0% 9%;
    --primary-foreground: 0 0% 98%;
    --secondary: 0 0% 96.1%;
    --secondary-foreground: 0 0% 9%;
    --muted: 0 0% 96.1%;
    --muted-foreground: 0 0% 45.1%;
    --accent: 0 0% 96.1%;
    --accent-foreground: 0 0% 9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 89.8%;
    --input: 0 0% 89.8%;
    --ring: 0 0% 3.9%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 0 0% 3.9%;
    --foreground: 0 0% 98%;
    --card: 0 0% 3.9%;
    --card-foreground: 0 0% 98%;
    --popover: 0 0% 3.9%;
    --popover-foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 0 0% 9%;
    --secondary: 0 0% 14.9%;
    --secondary-foreground: 0 0% 98%;
    --muted: 0 0% 14.9%;
    --muted-foreground: 0 0% 63.9%;
    --accent: 0 0% 14.9%;
    --accent-foreground: 0 0% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 14.9%;
    --input: 0 0% 14.9%;
    --ring: 0 0% 83.1%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
`.trim()

export function createInitCommand() {
  const command = new Command('init')
    .description('Initialize NasiUI in your project')
    .option('-y, --yes', 'Skip confirmation prompts', false)
    .option(
      '-t, --template <id>',
      'Scaffold a starter template (e.g. saas, dashboard, authentication)',
    )
    .option('--cwd <path>', 'Working directory', process.cwd())
    .action(async (options: { yes: boolean; template?: string; cwd: string }) => {
      try {
        await runInit(options.cwd, options.yes, options.template)
      } catch (error) {
        handleError(error)
      }
    })

  return command
}

async function runInit(cwd: string, yes: boolean, templateId?: string) {
  p.intro(pc.bgCyan(pc.black(' nasiui init ')))

  const project = await detectProject(cwd)
  const pm = detectPackageManager(cwd)

  if (existsSync(getConfigPath(cwd))) {
    const overwrite = yes
      ? true
      : ((await p.confirm({
          message: 'components.json already exists. Overwrite?',
          initialValue: false,
        })) as boolean)

    if (p.isCancel(overwrite) || !overwrite) {
      p.cancel('Initialization cancelled.')
      process.exit(0)
    }
  }

  logger.info(`Detected framework: ${pc.bold(project.framework)}`)
  logger.info(`Package manager: ${pc.bold(pm)}`)

  const cssDefault = project.cssPath ?? (project.appDir ? 'app/globals.css' : 'src/index.css')

  const answers = yes
    ? {
        css: cssDefault,
        rsc: project.framework === 'nextjs',
      }
    : await p.group({
        css: () =>
          p.text({
            message: 'Where is your global CSS file?',
            initialValue: cssDefault,
            validate: (value) => (value.trim() ? undefined : 'CSS path is required'),
          }),
        rsc: () =>
          p.confirm({
            message: 'Are you using React Server Components?',
            initialValue: project.framework === 'nextjs',
          }),
      })

  if (p.isCancel(answers)) {
    p.cancel('Initialization cancelled.')
    process.exit(0)
  }

  const config: ComponentsConfig = componentsConfigSchema.parse({
    $schema: 'https://nasiui.com/schema.json',
    style: 'default',
    rsc: answers.rsc,
    tsx: true,
    tailwind: {
      config: '',
      css: answers.css,
      baseColor: 'neutral',
      cssVariables: true,
    },
    aliases: {
      components: '@/components',
      utils: '@/lib/utils',
      ui: '@/components/ui',
      hooks: '@/hooks',
      lib: '@/lib',
    },
  })

  const spinner = ora('Writing configuration').start()
  await saveConfig(cwd, config)
  spinner.succeed('Created components.json')

  await setupUtils(cwd, config)
  await setupGlobalsCss(cwd, config)

  const installSpinner = ora('Installing dependencies').start()
  try {
    await runPackageManager(pm, [...BASE_DEPENDENCIES, 'tailwindcss'], cwd)
    installSpinner.succeed('Dependencies installed')
  } catch (error) {
    installSpinner.fail('Failed to install dependencies')
    throw error
  }

  p.outro(pc.green('NasiUI initialized successfully!'))
  logger.dim('Try: nasiui add button card')

  if (templateId) {
    if (!isScaffoldTemplate(templateId)) {
      logger.warn(`No scaffold for "${templateId}". Available: saas, dashboard, authentication`)
      return
    }

    const spinner2 = ora(`Scaffolding ${templateId} template`).start()
    try {
      const templateComponents: Record<string, string[]> = {
        saas: [
          'button',
          'card',
          'badge',
          'input',
          'label',
          'checkbox',
          'separator',
          'login-form',
          'admin-shell',
        ],
        dashboard: ['button', 'card', 'badge', 'separator', 'admin-shell'],
        authentication: ['button', 'card', 'input', 'label', 'checkbox', 'separator', 'login-form'],
      }

      const components = templateComponents[templateId] ?? []
      if (components.length > 0) {
        spinner2.text = `Adding ${components.length} components for ${templateId}…`
        await runAdd(cwd, components, false)
      }

      await scaffoldTemplate({ cwd, templateId, config })
      spinner2.succeed(`Template "${templateId}" scaffolded`)
      logger.dim(`Open your app and visit the new pages.`)
    } catch (error) {
      spinner2.fail(`Failed to scaffold template "${templateId}"`)
      throw error
    }
  }
}

async function setupUtils(cwd: string, config: ComponentsConfig) {
  const utilsPath = join(cwd, config.aliases.utils.replace(/^@\//, '').replace(/^\.\//, '') + '.ts')
  if (existsSync(utilsPath)) {
    logger.warn(`Skipped ${utilsPath} (already exists)`)
    return
  }

  const content = await getTransformedTemplate('utils.ts', config)
  await mkdir(dirname(utilsPath), { recursive: true })
  await writeFile(utilsPath, content, 'utf8')
  logger.success(`Created ${utilsPath.replace(cwd, '.')}`)
}

async function setupGlobalsCss(cwd: string, config: ComponentsConfig) {
  const cssPath = join(cwd, config.tailwind.css)
  await mkdir(dirname(cssPath), { recursive: true })

  if (!existsSync(cssPath)) {
    const base = `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n${DEFAULT_CSS_VARS}\n`
    await writeFile(cssPath, base, 'utf8')
    logger.success(`Created ${config.tailwind.css}`)
    return
  }

  const existing = await readFile(cssPath, 'utf8')
  if (existing.includes('--background')) {
    logger.warn(`Skipped CSS variables (${config.tailwind.css} already has theme vars)`)
    return
  }

  await writeFile(cssPath, `${existing.trim()}\n\n${DEFAULT_CSS_VARS}\n`, 'utf8')
  logger.success(`Added CSS variables to ${config.tailwind.css}`)
}
