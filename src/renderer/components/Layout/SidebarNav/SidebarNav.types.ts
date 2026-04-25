import type { LucideIcon } from 'lucide-react'
import type { LayoutModule } from '@renderer/components/Layout/ModulePlaceholder'

export interface SidebarNavItem {
  readonly key: LayoutModule
  readonly label: string
  readonly icon: LucideIcon
}

export interface SidebarNavProps {
  readonly activeModule: LayoutModule
  readonly items: readonly SidebarNavItem[]
  readonly onSelect: (module: LayoutModule) => void
}
