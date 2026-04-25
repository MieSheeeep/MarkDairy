import { create } from 'zustand'
import type { LayoutModule } from '@renderer/components/Layout/ModulePlaceholder'

interface AppShellState {
  readonly activeModule: LayoutModule
  setActiveModule: (module: LayoutModule) => void
}

export const useAppShellStore = create<AppShellState>((set) => ({
  activeModule: 'today',
  setActiveModule: (module) => {
    set({ activeModule: module })
  },
}))
