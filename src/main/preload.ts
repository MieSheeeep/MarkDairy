import { contextBridge, ipcRenderer } from 'electron'
import type { ElectronBridge } from '@shared/types/electron'

const electronBridge: ElectronBridge = {
  ipcRenderer: {
    invoke: (channel, ...args) => ipcRenderer.invoke(channel, ...args),
  },
}

contextBridge.exposeInMainWorld('electron', electronBridge)
