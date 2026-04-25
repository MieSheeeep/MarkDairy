import { app, dialog, ipcMain } from 'electron'
import { join } from 'node:path'
import { mkdirSync } from 'node:fs'
import { access, readFile, writeFile } from 'node:fs/promises'
import { IPC_CHANNELS } from '@shared/ipc-channels'
import { createAppLogger } from '@main/utils/logger'

const logger = createAppLogger('config-service')

interface AppConfig {
  diaryRoot: string | null
  lastOpenedAt?: string
}

const configDir = join(app.getPath('home'), '.markdiary')
const configPath = join(configDir, 'app-config.json')

const defaultConfig: AppConfig = {
  diaryRoot: null,
}

const ensureConfigDir = (): void => {
  mkdirSync(configDir, { recursive: true })
}

const readConfig = async (): Promise<AppConfig> => {
  try {
    await access(configPath)
    const raw = await readFile(configPath, 'utf-8')
    return { ...defaultConfig, ...JSON.parse(raw) } as AppConfig
  } catch {
    return { ...defaultConfig }
  }
}

const writeConfig = async (config: AppConfig): Promise<void> => {
  ensureConfigDir()
  await writeFile(configPath, JSON.stringify(config, null, 2), 'utf-8')
}

// ---------------------------------------------------------------------------
// 供 main/index.ts 启动时调用
// ---------------------------------------------------------------------------
export const getConfig = readConfig

// ---------------------------------------------------------------------------
// 供 main/index.ts 调用的 handler 注册入口
// ---------------------------------------------------------------------------
export const registerConfigHandlers = (): void => {
  ipcMain.handle(IPC_CHANNELS.config.get, async () => {
    logger.info('读取应用配置')
    return readConfig()
  })

  ipcMain.handle(IPC_CHANNELS.config.set, async (_event, key: string, value: unknown) => {
    logger.info('写入应用配置：%s = %s', key, String(value))
    const config = await readConfig()
    ;(config as unknown as Record<string, unknown>)[key] = value
    await writeConfig(config)
    return { success: true }
  })

  ipcMain.handle(IPC_CHANNELS.dialog.selectFolder, async () => {
    const result = await dialog.showOpenDialog({
      title: '选择日记库文件夹',
      properties: ['openDirectory'],
    })

    if (result.canceled || result.filePaths.length === 0) {
      return null
    }

    logger.info('用户选择了日记库：%s', result.filePaths[0])
    return result.filePaths[0]
  })

  logger.info('config / dialog IPC handler 已注册')
}
