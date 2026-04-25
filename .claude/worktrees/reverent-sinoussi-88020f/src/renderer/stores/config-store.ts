import { create } from 'zustand'
import { configService } from '@renderer/services/config-service'

interface ConfigState {
  readonly diaryRoot: string | null
  readonly isConfigured: boolean
  readonly loading: boolean
  loadConfig: () => Promise<void>
  setDiaryRoot: (path: string) => Promise<void>
}

export const useConfigStore = create<ConfigState>((set) => ({
  diaryRoot: null,
  isConfigured: false,
  loading: true,

  loadConfig: async () => {
    try {
      const config = await configService.get()
      set({
        diaryRoot: config.diaryRoot,
        isConfigured: config.diaryRoot !== null && config.diaryRoot !== '',
        loading: false,
      })
    } catch {
      set({ loading: false })
    }
  },

  setDiaryRoot: async (path: string) => {
    await configService.update({ diaryRoot: path })
    set({
      diaryRoot: path,
      isConfigured: true,
    })
  },
}))
