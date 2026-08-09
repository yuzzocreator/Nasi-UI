import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import type { ComponentsConfig } from './config.js'
import { logger } from './logger.js'
import { assertPathWithinCwd, assertSafeRelativePath } from './paths.js'
import type { RegistryItem } from './registry.js'
import { resolveTargetPath } from './registry.js'
import { getTransformedTemplate } from './transform.js'

export async function writeRegistryItem(
  cwd: string,
  item: RegistryItem,
  config: ComponentsConfig,
  options: { overwrite?: boolean } = {},
): Promise<{ path: string; created: boolean }> {
  const relativePath = assertSafeRelativePath(resolveTargetPath(item.target, config))
  const absolutePath = assertPathWithinCwd(cwd, join(cwd, relativePath))
  const exists = existsSync(absolutePath)

  if (exists && !options.overwrite) {
    logger.warn(`Skipped ${relativePath} (already exists)`)
    return { path: relativePath, created: false }
  }

  const content = await getTransformedTemplate(item.template, config)
  await mkdir(dirname(absolutePath), { recursive: true })
  await writeFile(absolutePath, content, 'utf8')

  logger.success(`${exists ? 'Updated' : 'Added'} ${relativePath}`)
  return { path: relativePath, created: !exists }
}

export async function readLocalComponent(
  cwd: string,
  item: RegistryItem,
  config: ComponentsConfig,
): Promise<string | null> {
  const relativePath = assertSafeRelativePath(resolveTargetPath(item.target, config))
  const absolutePath = assertPathWithinCwd(cwd, join(cwd, relativePath))

  if (!existsSync(absolutePath)) return null

  const { readFile } = await import('node:fs/promises')
  return readFile(absolutePath, 'utf8')
}
