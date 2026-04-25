import type { FC } from 'react'
import type { ModuleViewportProps } from './ModuleViewport.types'

export const ModuleViewport: FC<ModuleViewportProps> = ({ activeModule, items }) => {
  return (
    <main className="flex-1 overflow-auto p-6">
      {items.map(({ key, content }) => {
        const isActive = activeModule === key

        return (
          <div
            key={key}
            aria-hidden={!isActive}
            className="h-full"
            style={{ display: isActive ? 'block' : 'none' }}
          >
            {content}
          </div>
        )
      })}
    </main>
  )
}
