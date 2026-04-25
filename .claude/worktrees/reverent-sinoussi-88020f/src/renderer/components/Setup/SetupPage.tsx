import { useState, type FC } from 'react'
import { motion } from 'framer-motion'
import { FolderOpen } from 'lucide-react'
import { configService } from '@renderer/services/config-service'
import { useConfigStore } from '@renderer/stores/config-store'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export const SetupPage: FC = () => {
  const [selectedPath, setSelectedPath] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const setDiaryRoot = useConfigStore((s) => s.setDiaryRoot)

  const handleBrowse = async () => {
    const folder = await configService.selectFolder()
    if (folder) {
      setSelectedPath(folder)
    }
  }

  const handleConfirm = async () => {
    if (!selectedPath) return
    setSaving(true)
    await setDiaryRoot(selectedPath)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)]">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md px-8"
      >
        {/* 标题 */}
        <motion.div variants={itemVariants} className="mb-8 text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-muted)] text-[var(--accent)]">
            <FolderOpen size={28} />
          </span>
          <h1 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
            欢迎使用 MarkDiary
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            你的个人日记与任务管理助手。
            <br />
            首先，请选择你的日记库文件夹。
          </p>
        </motion.div>

        {/* 路径选择卡片 */}
        <motion.div
          variants={itemVariants}
          className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
        >
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
            日记库路径
          </label>

          <div className="flex items-center gap-2">
            <span className="min-w-0 flex-1 truncate rounded-lg bg-[var(--bg-secondary)] px-3 py-2 text-sm text-[var(--text-secondary)]">
              {selectedPath ?? '尚未选择...'}
            </span>
            <button
              type="button"
              onClick={() => {
                void handleBrowse()
              }}
              className="shrink-0 rounded-lg bg-[var(--accent-muted)] px-3.5 py-2 text-sm font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
            >
              浏览...
            </button>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            选择后，你的所有日记和任务都将存放在此文件夹下。
          </p>
        </motion.div>

        {/* 确认按钮 */}
        <motion.div variants={itemVariants} className="mt-6">
          <button
            type="button"
            disabled={!selectedPath || saving}
            onClick={() => {
              void handleConfirm()
            }}
            className="w-full rounded-xl bg-[var(--accent)] py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {saving ? '正在保存...' : '开始使用'}
          </button>
        </motion.div>
      </motion.div>
    </div>
  )
}
