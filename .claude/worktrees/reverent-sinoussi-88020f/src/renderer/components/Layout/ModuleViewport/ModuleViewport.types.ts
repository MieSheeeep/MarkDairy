import type { ReactNode } from 'react'
import type { LayoutModule } from '@renderer/components/Layout/ModulePlaceholder'

export interface ModuleViewportItem {
  readonly key: LayoutModule
  readonly content: ReactNode
}

export interface ModuleViewportProps {
  readonly activeModule: LayoutModule
  readonly items: readonly ModuleViewportItem[]
}
