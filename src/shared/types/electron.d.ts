import type { IpcChannel } from '@shared/ipc-channels'

export interface ElectronBridge {
  readonly ipcRenderer: {
    invoke: (channel: IpcChannel, ...args: readonly unknown[]) => Promise<unknown>
  }
}

declare global {
  interface Window {
    electron: ElectronBridge
  }
}

export {}
