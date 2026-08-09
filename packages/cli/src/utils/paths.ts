import { isAbsolute, relative, resolve } from 'node:path'
import { CLIError } from './logger.js'

/**
 * Ensure a resolved filesystem path stays inside the project cwd.
 * Blocks path traversal via malicious aliases or registry targets.
 */
export function assertPathWithinCwd(cwd: string, absolutePath: string): string {
  const root = resolve(cwd)
  const target = resolve(absolutePath)
  const rel = relative(root, target)

  if (rel.startsWith('..') || isAbsolute(rel)) {
    throw new CLIError(
      'Refusing to write outside the project directory.',
      `Resolved path: ${target}`,
    )
  }

  return target
}

/**
 * Reject alias/target segments that escape via `..` before path join.
 */
export function assertSafeRelativePath(relativePath: string): string {
  const normalized = relativePath.replace(/\\/g, '/')
  const parts = normalized.split('/')

  if (parts.some((part) => part === '..')) {
    throw new CLIError('Unsafe path segment detected.', `Path contains "..": ${relativePath}`)
  }

  if (isAbsolute(relativePath) || /^[a-zA-Z]:/.test(relativePath)) {
    throw new CLIError('Absolute paths are not allowed in component targets.', relativePath)
  }

  return relativePath
}
