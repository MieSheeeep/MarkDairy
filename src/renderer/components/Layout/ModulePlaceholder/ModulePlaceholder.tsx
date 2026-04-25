import type { FC } from 'react'
import type { ModulePlaceholderProps } from './ModulePlaceholder.types'

export const ModulePlaceholder: FC<ModulePlaceholderProps> = ({ title }) => {
  return (
    <section className="flex h-full flex-col rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] p-8 shadow-app">
      <span className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--text-secondary)]">MarkDiary</span>
      <h1 className="mt-4 text-4xl font-semibold text-[var(--text-primary)]">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-secondary)]">{title}模块（待实现）</p>
    </section>
  )
}
