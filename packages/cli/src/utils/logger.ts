import pc from 'picocolors'

export const logger = {
  info(message: string) {
    console.log(pc.blue('ℹ'), message)
  },
  success(message: string) {
    console.log(pc.green('✔'), message)
  },
  warn(message: string) {
    console.log(pc.yellow('⚠'), message)
  },
  error(message: string) {
    console.error(pc.red('✖'), message)
  },
  break() {
    console.log()
  },
  title(message: string) {
    console.log()
    console.log(pc.bold(message))
    console.log()
  },
  dim(message: string) {
    console.log(pc.dim(message))
  },
}

export class CLIError extends Error {
  constructor(
    message: string,
    public readonly hint?: string,
  ) {
    super(message)
    this.name = 'CLIError'
  }
}

export function handleError(error: unknown): never {
  if (error instanceof CLIError) {
    logger.error(error.message)
    if (error.hint) {
      logger.dim(`  ${error.hint}`)
    }
    process.exit(1)
  }

  if (error instanceof Error) {
    logger.error(error.message)
    process.exit(1)
  }

  logger.error('An unknown error occurred.')
  process.exit(1)
}
