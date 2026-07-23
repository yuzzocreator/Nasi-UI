import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { z } from 'zod'
import { CLIError } from './logger.js'

export const componentsConfigSchema = z.object({
  $schema: z.string().optional(),
  style: z.string().default('default'),
  rsc: z.boolean().default(true),
  tsx: z.boolean().default(true),
  tailwind: z.object({
    config: z.string().default(''),
    css: z.string().default('app/globals.css'),
    baseColor: z.string().default('neutral'),
    cssVariables: z.boolean().default(true),
  }),
  aliases: z.object({
    components: z.string().default('@/components'),
    utils: z.string().default('@/lib/utils'),
    ui: z.string().default('@/components/ui'),
    hooks: z.string().default('@/hooks'),
    lib: z.string().default('@/lib'),
  }),
})

export type ComponentsConfig = z.infer<typeof componentsConfigSchema>

export const CONFIG_FILENAME = 'components.json'

export function getConfigPath(cwd: string) {
  return join(cwd, CONFIG_FILENAME)
}

export async function loadConfig(cwd: string): Promise<ComponentsConfig> {
  const configPath = getConfigPath(cwd)

  if (!existsSync(configPath)) {
    throw new CLIError(
      `${CONFIG_FILENAME} not found.`,
      `Run ${pc('nasiui init')} to create one.`,
    )
  }

  const raw = await readFile(configPath, 'utf8')
  let parsed: unknown

  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new CLIError(`${CONFIG_FILENAME} is not valid JSON.`)
  }

  const result = componentsConfigSchema.safeParse(parsed)
  if (!result.success) {
    throw new CLIError(
      `${CONFIG_FILENAME} is invalid.`,
      result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('\n  '),
    )
  }

  return result.data
}

export async function saveConfig(cwd: string, config: ComponentsConfig) {
  const { writeFile } = await import('node:fs/promises')
  const configPath = getConfigPath(cwd)
  await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, 'utf8')
}

function pc(text: string) {
  return `\`${text}\``
}

export function resolveAliasPath(alias: string, config: ComponentsConfig) {
  const map: Record<string, string> = {
    '@/components': config.aliases.components,
    '@/lib/utils': config.aliases.utils,
    '@/components/ui': config.aliases.ui,
    '@/hooks': config.aliases.hooks,
    '@/lib': config.aliases.lib,
  }

  return map[alias] ?? alias
}
