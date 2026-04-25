import { useEffect, type FC } from 'react'
import { AppLayout } from '@renderer/components/Layout/AppLayout'
import { SetupPage } from '@renderer/components/Setup'
import { useConfigStore } from '@renderer/stores/config-store'

export const App: FC = () => {
  const isConfigured = useConfigStore((s) => s.isConfigured)
  const loading = useConfigStore((s) => s.loading)
  const loadConfig = useConfigStore((s) => s.loadConfig)

  useEffect(() => {
    void loadConfig()
  }, [loadConfig])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)]">
        <span className="text-sm text-[var(--text-muted)]">加载中...</span>
      </div>
    )
  }

  if (!isConfigured) {
    return <SetupPage />
  }

  return <AppLayout />
}
