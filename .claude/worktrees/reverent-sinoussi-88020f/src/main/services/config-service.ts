import { app, BrowserWindow, dialog, ipcMain } from 'electron'
import { join } from 'node:path'
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { IPC_CHANNELS } from '@shared/ipc-channels'
import type { AppConfig } from '@shared/types/config'
import { createAppLogger } from '@main/utils/logger'

const logger = createAppLogger('config-service')

const configDir = join(app.getPath('home'), '.markdiary')
const configPath = join(configDir, 'app-config.json')

const defaultConfig: AppConfig = {
  diaryRoot: null,
}

const ensureConfigDir = async (): Promise<void> => {
  await mkdir(configDir, { recursive: true })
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
  await ensureConfigDir()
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

  ipcMain.handle(IPC_CHANNELS.config.set, async (_event, patch: Partial<AppConfig>) => {
    logger.info('写入应用配置 patch：%s', JSON.stringify(patch))
    const config = await readConfig()
    await writeConfig({ ...config, ...patch })
    return { success: true }
  })

  ipcMain.handle(IPC_CHANNELS.dialog.selectFolder, async (event) => {
    // Windows 上不传父窗口，对话框可能被主窗口遮挡或不获得焦点。
    const parent = BrowserWindow.fromWebContents(event.sender)
    const options: Electron.OpenDialogOptions = {
      title: '选择日记库文件夹',
      properties: ['openDirectory'],
    }
    const result = parent
      ? await dialog.showOpenDialog(parent, options)
      : await dialog.showOpenDialog(options)

    if (result.canceled || result.filePaths.length === 0) {
      return null
    }

    logger.info('用户选择了日记库：%s', result.filePaths[0])
    return result.filePaths[0]
  })

  logger.info('config / dialog IPC handler 已注册')
}
