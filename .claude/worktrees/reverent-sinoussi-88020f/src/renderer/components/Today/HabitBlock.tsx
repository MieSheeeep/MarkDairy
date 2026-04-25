import type { FC } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface HabitItem {
  readonly label: string
  readonly streak: number
  readonly doneToday: boolean
}

const mockHabits: readonly HabitItem[] = [
  { label: '跑步30分钟', streak: 5, doneToday: false },
  { label: '背50个单词', streak: 3, doneToday: false },
]

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export const HabitBlock: FC = () => {
  return (
    <motion.div
      variants={itemVariants}
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
    >
      <div className="mb-3 flex items-center gap-2 text-[var(--text-secondary)]">
        <span className="text-sm font-medium">🔁 习惯打卡</span>
      </div>

      <ul className="space-y-3">
        {mockHabits.map((habit) => (
          <li key={habit.label} className="flex items-center justify-between">
            <div>
              <span className="text-sm text-[var(--text-primary)]">{habit.label}</span>
              <span className="ml-2 text-xs text-[var(--text-muted)]">
                连续 {habit.streak} 天
              </span>
            </div>
            <button
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                habit.doneToday
                  ? 'bg-[var(--success)] text-white'
                  : 'bg-[var(--accent-muted)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white'
              }`}
            >
              <Check size={12} />
              打卡
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
