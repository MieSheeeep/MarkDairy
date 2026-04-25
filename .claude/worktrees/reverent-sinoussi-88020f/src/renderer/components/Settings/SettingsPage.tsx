import { useState, type FC } from 'react'
import { motion } from 'framer-motion'
import { FolderOpen } from 'lucide-react'
import { configService } from '@renderer/services/config-service'
import { useConfigStore } from '@renderer/stores/config-store'

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export const SettingsPage: FC = () => {
  const diaryRoot = useConfigStore((s) => s.diaryRoot)
  const setDiaryRoot = useConfigStore((s) => s.setDiaryRoot)
  const [saving, setSaving] = useState(false)

  const handleChangeFolder = async () => {
    const folder = await configService.selectFolder()
    if (!folder) return

    setSaving(true)
    await setDiaryRoot(folder)
    setSaving(false)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
      >
        <h1 className="mb-6 text-2xl font-bold text-[var(--text-primary)]">设置</h1>
      </motion.div>

      {/* 数据 */}
      <motion.section
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
      >
        <h2 className="mb-4 text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
          数据
        </h2>

        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <FolderOpen size={16} className="shrink-0 text-[var(--text-secondary)]" />
              <span className="text-sm font-medium text-[var(--text-primary)]">日记库路径</span>
            </div>
            <p className="mt-1 truncate text-sm text-[var(--text-muted)]">
              {diaryRoot ?? '未设置'}
            </p>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => {
              void handleChangeFolder()
            }}
            className="ml-4 shrink-0 rounded-lg bg-[var(--accent-muted)] px-3.5 py-1.5 text-sm font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white"
          >
            {saving ? '...' : '修改'}
          </button>
        </div>
      </motion.section>
    </div>
  )
}
