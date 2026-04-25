import type { FC, KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import type { LayoutModule } from '@renderer/components/Layout/ModulePlaceholder'
import type { SidebarNavProps } from './SidebarNav.types'

const handleKeyboardSelect = (
  event: KeyboardEvent<HTMLButtonElement>,
  module: LayoutModule,
  onSelect: (nextModule: LayoutModule) => void,
): void => {
  if (event.key !== 'Enter' && event.key !== ' ') {
    return
  }

  event.preventDefault()
  onSelect(module)
}

export const SidebarNav: FC<SidebarNavProps> = ({ activeModule, items, onSelect }) => {
  return (
    <aside className="flex w-[var(--sidebar-width)] flex-col items-center gap-2 border-r border-[var(--border)] bg-[var(--bg-secondary)] py-2">
      {items.map(({ key, label, icon: Icon }) => {
        const isActive = activeModule === key

        return (
          <button
            key={key}
            type="button"
            aria-label={label}
            aria-pressed={isActive}
            tabIndex={0}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors duration-200 hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
            onClick={() => {
              onSelect(key)
            }}
            onKeyDown={(event) => {
              handleKeyboardSelect(event, key, onSelect)
            }}
          >
            {isActive ? (
              <motion.span
                layoutId="active-nav-indicator"
                className="absolute inset-0 rounded-xl bg-[var(--accent-muted)]"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            ) : null}
            <Icon
              className={isActive ? 'relative z-10 h-5 w-5 text-[var(--accent)]' : 'relative z-10 h-5 w-5'}
              strokeWidth={2.2}
            />
          </button>
        )
      })}
    </aside>
  )
}
