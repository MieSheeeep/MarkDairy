import { IPC_CHANNELS } from '@shared/ipc-channels'
import type { AppConfig } from '@shared/types/config'

export const configService = {
  async get(): Promise<AppConfig> {
    return window.electron.ipcRenderer.invoke(IPC_CHANNELS.config.get) as Promise<AppConfig>
  },

  async update(patch: Partial<AppConfig>): Promise<void> {
    await window.electron.ipcRenderer.invoke(IPC_CHANNELS.config.set, patch)
  },

  async selectFolder(): Promise<string | null> {
    return window.electron.ipcRenderer.invoke(IPC_CHANNELS.dialog.selectFolder) as Promise<string | null>
  },
}
