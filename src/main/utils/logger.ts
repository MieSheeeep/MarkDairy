type LogLevel = 'INFO' | 'WARN' | 'ERROR'

type LogMethod = (message: string, ...args: readonly unknown[]) => void

export interface AppLogger {
  info: LogMethod
  warn: LogMethod
  error: LogMethod
}

const writeLog = (scope: string, level: LogLevel, message: string, args: readonly unknown[]): void => {
  const timestamp = new Date().toISOString()
  const prefix = `[${timestamp}] [${scope}] [${level}]`

  if (level === 'ERROR') {
    console.error(prefix, message, ...args)
    return
  }

  if (level === 'WARN') {
    console.warn(prefix, message, ...args)
    return
  }

  console.info(prefix, message, ...args)
}

export const createAppLogger = (scope: string): AppLogger => ({
  info: (message, ...args) => writeLog(scope, 'INFO', message, args),
  warn: (message, ...args) => writeLog(scope, 'WARN', message, args),
  error: (message, ...args) => writeLog(scope, 'ERROR', message, args),
})
