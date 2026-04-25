import type { FC } from 'react'
import { motion } from 'framer-motion'
import { DiaryBlock } from './DiaryBlock'
import { TodoBlock } from './TodoBlock'
import { HabitBlock } from './HabitBlock'
import { AiBlock } from './AiBlock'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const headerVariants = {
  hidden: { opacity: 0, y: -4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

export const TodayPage: FC = () => {
  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        className="mb-6"
      >
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          4月24日 星期四
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          又是新的一天 ☀️
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 gap-4"
      >
        <DiaryBlock />
        <TodoBlock />
        <HabitBlock />
        <AiBlock />
      </motion.div>
    </div>
  )
}
