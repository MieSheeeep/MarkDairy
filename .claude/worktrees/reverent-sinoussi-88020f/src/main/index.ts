import { app, BrowserWindow, globalShortcut, ipcMain, Menu, nativeImage, Tray } from 'electron'
import { join } from 'node:path'
import { format } from 'node:util'
import { createAppLogger } from '@main/utils/logger'
import { registerConfigHandlers } from '@main/services/config-service'
import { IPC_CHANNELS } from '@shared/ipc-channels'

const logger = createAppLogger('main')
let mainWindow: BrowserWindow | null = null
let tray: Tray | null = null
let isQuitting = false

// ---------------------------------------------------------------------------
// IPC handlers
// ---------------------------------------------------------------------------
const registerIpcHandlers = (): void => {
  ipcMain.handle(IPC_CHANNELS.app.getVersion, () => {
    return app.getVersion()
  })
}

// ---------------------------------------------------------------------------
// 托盘图标（简易占位图标：蓝底白字 M）
// ---------------------------------------------------------------------------
const createTrayIcon = (): Electron.NativeImage => {
  const svg = `<svg width="32" height="32" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="6" fill="#4a9eff"/>
    <text x="16" y="22" text-anchor="middle" font-size="20" font-weight="bold" font-family="Arial" fill="#fff">M</text>
  </svg>`
  return nativeImage.createFromDataURL(
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg),
  )
}

// ---------------------------------------------------------------------------
// 系统托盘
// ---------------------------------------------------------------------------
const createTray = (): void => {
  tray = new Tray(createTrayIcon())
  tray.setToolTip('MarkDiary')

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示窗口',
      click: () => {
        if (mainWindow) {
          mainWindow.show()
          mainWindow.focus()
        }
      },
    },
    { type: 'separator' },
    {
      label: '退出',
      click: () => {
        isQuitting = true
        app.quit()
      },
    },
  ])

  tray.setContextMenu(contextMenu)

  tray.on('double-click', () => {
    if (mainWindow) {
      mainWindow.show()
      mainWindow.focus()
    }
  })

  logger.info('系统托盘已创建')
}

// ---------------------------------------------------------------------------
// 全局热键
// ---------------------------------------------------------------------------
const registerGlobalShortcut = (): void => {
  const registered = globalShortcut.register('CommandOrControl+Shift+D', () => {
    if (!mainWindow) return
    if (mainWindow.isVisible()) {
      mainWindow.focus()
    } else {
      mainWindow.show()
      mainWindow.focus()
    }
  })

  if (!registered) {
    logger.warn('全局热键 Ctrl+Shift+D 注册失败，可能被其他应用占用')
  } else {
    logger.info('全局热键 Ctrl+Shift+D 已注册')
  }
}

// ---------------------------------------------------------------------------
// 主窗口
// ---------------------------------------------------------------------------
const createMainWindow = async (): Promise<void> => {
  const window = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 1200,
    minHeight: 720,
    show: false,
    webPreferences: {
      preload: join(__dirname, '../preload/preload.mjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  })

  window.once('ready-to-show', () => {
    window.show()
  })

  // 关闭窗口时隐藏到托盘，而非退出
  window.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault()
      window.hide()
    }
  })

  if (process.env.ELECTRON_RENDERER_URL) {
    await window.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    await window.loadFile(join(__dirname, '../renderer/index.html'))
  }

  mainWindow = window
  logger.info('主窗口已创建')
}

// ---------------------------------------------------------------------------
// 应用生命周期
// ---------------------------------------------------------------------------
app.on('before-quit', () => {
  isQuitting = true
})

app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})

app.on('window-all-closed', () => {
  // 所有窗口关闭时不退出，应用驻留托盘
})

app.on('activate', () => {
  if (mainWindow) {
    mainWindow.show()
    mainWindow.focus()
  } else {
    void createMainWindow()
  }
})

void app.whenReady()
  .then(async () => {
    logger.info('应用启动')
    registerIpcHandlers()
    registerConfigHandlers()
    await createMainWindow()
    createTray()
    registerGlobalShortcut()
  })
  .catch((error: unknown) => {
    logger.error(
      '应用初始化失败：%s',
      error instanceof Error ? (error.stack ?? error.message) : format(error),
    )
  })

process.on('uncaughtException', (error) => {
  logger.error(
    '未捕获异常：%s',
    error instanceof Error ? (error.stack ?? error.message) : format(error),
  )
})
