import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { ComponentsConfig } from './config.js'
import { CLIError } from './logger.js'

const __dirname = dirname(fileURLToPath(import.meta.url))

export function getTemplatesDir() {
  const candidates = [
    join(__dirname, 'templates'),
    join(__dirname, '..', 'templates'),
    join(__dirname, '..', 'src', 'templates'),
  ]

  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate
  }

  return candidates[0]!
}

export async function readTemplate(templateFile: string): Promise<string> {
  const templatePath = join(getTemplatesDir(), templateFile)

  try {
    return await readFile(templatePath, 'utf8')
  } catch {
    throw new CLIError(`Template not found: ${templateFile}`)
  }
}

export function transformTemplate(content: string, config: ComponentsConfig): string {
  let result = content

  const replacements: Array<[string, string]> = [
    ['@/lib/utils', config.aliases.utils],
    ['@/components/ui', config.aliases.ui],
    ['@/components', config.aliases.components],
    ['@/hooks', config.aliases.hooks],
    ['@/lib', config.aliases.lib],
  ]

  for (const [from, to] of replacements) {
    result = result.replaceAll(from, to)
  }

  if (!config.rsc) {
    result = result.replace(/^['"]use client['"]\n\n?/m, '')
  }

  return result
}

export async function getTransformedTemplate(
  templateFile: string,
  config: ComponentsConfig,
): Promise<string> {
  const raw = await readTemplate(templateFile)
  return transformTemplate(raw, config)
}
