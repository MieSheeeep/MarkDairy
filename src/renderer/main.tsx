import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@renderer/App'
import '@renderer/styles/tailwind.css'
import '@renderer/styles/theme.css'
import '@renderer/styles/globals.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('未找到根节点 #root')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
