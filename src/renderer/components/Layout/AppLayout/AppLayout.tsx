import type { FC } from 'react'
import { Bot, BookText, CalendarDays, CheckSquare, Home, Search, Settings } from 'lucide-react'
import { ModulePlaceholder, type LayoutModule } from '@renderer/components/Layout/ModulePlaceholder'
import { ModuleViewport } from '@renderer/components/Layout/ModuleViewport'
import { SidebarNav, type SidebarNavItem } from '@renderer/components/Layout/SidebarNav'
import { SettingsPage } from '@renderer/components/Settings'
import { TodayPage } from '@renderer/components/Today'
import { useAppShellStore } from '@renderer/stores/app-shell-store'

const sidebarItems: readonly SidebarNavItem[] = [
  { key: 'today', label: '今天', icon: Home },
  { key: 'diary', label: '日记', icon: BookText },
  { key: 'tasks', label: '任务', icon: CheckSquare },
  { key: 'calendar', label: '日历', icon: CalendarDays },
  { key: 'search', label: '搜索', icon: Search },
  { key: 'ai', label: 'AI', icon: Bot },
  { key: 'settings', label: '设置', icon: Settings },
] as const

const moduleTitles: Record<LayoutModule, string> = {
  today: '今天',
  diary: '日记',
  tasks: '任务',
  calendar: '日历',
  search: '搜索',
  ai: 'AI',
  settings: '设置',
}

const moduleItems = (Object.entries(moduleTitles) as [LayoutModule, string][]).map(([key, title]) => ({
  key,
  content: key === 'today'
    ? <TodayPage />
    : key === 'settings'
      ? <SettingsPage />
      : <ModulePlaceholder title={title} />,
}))

export const AppLayout: FC = () => {
  const activeModule = useAppShellStore((state) => state.activeModule)
  const setActiveModule = useAppShellStore((state) => state.setActiveModule)

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SidebarNav activeModule={activeModule} items={sidebarItems} onSelect={setActiveModule} />
      <ModuleViewport activeModule={activeModule} items={moduleItems} />
    </div>
  )
}
