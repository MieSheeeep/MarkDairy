import type { FC } from 'react'
import { motion } from 'framer-motion'
import { BookText, Pencil } from 'lucide-react'

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export const DiaryBlock: FC = () => {
  return (
    <motion.div
      variants={itemVariants}
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
    >
      <div className="mb-3 flex items-center gap-2 text-[var(--text-secondary)]">
        <BookText size={16} />
        <span className="text-sm font-medium">今日日记</span>
      </div>

      <h3 className="mb-1 text-lg font-semibold text-[var(--text-primary)]">
        图书馆的下午
      </h3>
      <p className="mb-4 text-sm text-[var(--text-muted)]">856 字</p>

      <button className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-muted)] px-3.5 py-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white">
        <Pencil size={14} />
        继续写
      </button>
    </motion.div>
  )
}
