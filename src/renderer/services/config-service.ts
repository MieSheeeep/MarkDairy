import { IPC_CHANNELS } from '@shared/ipc-channels'

interface AppConfig {
  diaryRoot: string | null
  lastOpenedAt?: string
}

export const configService = {
  async get(): Promise<AppConfig> {
    return window.electron.ipcRenderer.invoke(IPC_CHANNELS.config.get) as Promise<AppConfig>
  },

  async set(key: string, value: unknown): Promise<void> {
    await window.electron.ipcRenderer.invoke(IPC_CHANNELS.config.set, key, value)
  },

  async selectFolder(): Promise<string | null> {
    return window.electron.ipcRenderer.invoke(IPC_CHANNELS.dialog.selectFolder) as Promise<string | null>
  },
}
