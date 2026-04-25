import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      lib: {
        entry: resolve(rootDir, 'src/main/index.ts'),
      },
    },
    resolve: {
      alias: {
        '@main': resolve(rootDir, 'src/main'),
        '@shared': resolve(rootDir, 'src/shared'),
      },
    },
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      lib: {
        entry: resolve(rootDir, 'src/main/preload.ts'),
      },
    },
    resolve: {
      alias: {
        '@main': resolve(rootDir, 'src/main'),
        '@shared': resolve(rootDir, 'src/shared'),
      },
    },
  },
  renderer: {
    root: resolve(rootDir, 'src/renderer'),
    plugins: [react()],
    resolve: {
      alias: {
        '@renderer': resolve(rootDir, 'src/renderer'),
        '@shared': resolve(rootDir, 'src/shared'),
      },
    },
  },
})
