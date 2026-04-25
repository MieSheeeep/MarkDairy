import type { FC } from 'react'
import { motion } from 'framer-motion'
import { CheckSquare } from 'lucide-react'

interface TodoItem {
  readonly label: string
  readonly done: boolean
}

const mockTodos: readonly TodoItem[] = [
  { label: '交数据结构作业', done: true },
  { label: '复习线性代数期中考', done: false },
  { label: '联系郭老师确认下周组会', done: false },
]

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export const TodoBlock: FC = () => {
  return (
    <motion.div
      variants={itemVariants}
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
    >
      <div className="mb-3 flex items-center gap-2 text-[var(--text-secondary)]">
        <CheckSquare size={16} />
        <span className="text-sm font-medium">今日待办</span>
      </div>

      <ul className="space-y-2">
        {mockTodos.map((todo) => (
          <li
            key={todo.label}
            className="flex items-start gap-2.5 rounded-lg px-2 py-1.5 -mx-2 transition-colors hover:bg-[var(--bg-hover)] cursor-pointer"
          >
            <span
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                todo.done
                  ? 'border-[var(--success)] bg-[var(--success)] text-white'
                  : 'border-[var(--text-muted)]'
              }`}
            >
              {todo.done ? '✓' : null}
            </span>
            <span
              className={
                todo.done
                  ? 'text-sm text-[var(--text-muted)] line-through'
                  : 'text-sm text-[var(--text-primary)]'
              }
            >
              {todo.label}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
