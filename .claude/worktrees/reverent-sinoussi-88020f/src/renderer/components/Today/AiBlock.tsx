import type { FC } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export const AiBlock: FC = () => {
  return (
    <motion.div
      variants={itemVariants}
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
    >
      <div className="mb-3 flex items-center gap-2 text-[var(--text-secondary)]">
        <Sparkles size={16} />
        <span className="text-sm font-medium">AI 洞察</span>
      </div>

      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
        本周你已经写了 5 篇日记，情绪整体偏向积极。
        最近提到最多的话题是"学习"和"课题组"，建议周末可以给自己安排一些休息时间。
        今天的待办事项中有 2 项临近截止日期，注意合理安排。
      </p>
    </motion.div>
  )
}
