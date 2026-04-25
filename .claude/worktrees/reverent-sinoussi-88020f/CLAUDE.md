<!-- CLAUDE.md -->
# MarkDiary

Markdown-based diary + task manager desktop app. Data lives in local .md files, the app is just a skin.

## Stack

- Electron + React 18 + TypeScript (strict) + Vite
- TipTap (ProseMirror) for WYSIWYG Markdown editing
- Tailwind CSS + CSS variables for theming
- Zustand for state, @tanstack/virtual for lists, framer-motion for animation

## Architecture

- Main process: file I/O, system tray, global hotkeys
- Renderer: React UI, communicates via IPC service layer
- Two independent data sources: diary folder + task folder, joined by date in UI
- All data is Markdown with YAML frontmatter. Cache files (JSON) are derived and disposable.

See @docs/blueprint.md for full spec. See @docs/data-format.md for frontmatter schema.

## Code Rules

- All colors via CSS variables (semantic names). NEVER hardcode hex in components.
- All file I/O async. NEVER use fs.readFileSync or block the renderer main thread.
- Lists with >50 items MUST use @tanstack/virtual.
- CSS animations: ONLY transform + opacity. Never animate width/height/top/left/margin.
- Imports: named only, no default exports. Import libraries selectively (e.g. `import { debounce } from 'lodash/debounce'`).
- No `any` type. Use `unknown` + type narrowing.
- Components go in `src/renderer/components/[ModuleName]/`.
- Services go in `src/renderer/services/` (renderer-side) and `src/main/services/` (main-process).
- IPC channels defined in `src/shared/ipc-channels.ts`.

## Commands

```bash
npm run dev        # Start in dev mode
npm run build      # Build for production
npm run package    # Package as .exe
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Key Directories

```
src/
├── main/           # Electron main process
│   ├── services/   # File I/O, indexing, image processing
│   └── ipc/        # IPC handlers
├── renderer/       # React app
│   ├── components/ # UI components grouped by module
│   │   ├── Layout/     # Shell, sidebar, navigation
│   │   ├── Diary/      # Diary list, editor
│   │   ├── Tasks/      # Task list, task card
│   │   ├── Calendar/   # Calendar views
│   │   ├── Search/     # Search UI
│   │   ├── Today/      # "Today" homepage
│   │   └── Settings/   # Settings page
│   ├── services/   # IPC service wrappers (diaryService, taskService, etc.)
│   ├── stores/     # Zustand stores
│   ├── hooks/      # Custom React hooks
│   └── styles/     # Global CSS, theme variables
├── shared/         # Types, constants, IPC channel definitions
└── assets/         # Icons, splash screen
```

## Prohibited

- moment.js (use date-fns)
- lodash full import (import specific functions)
- console.log 仅限开发调试，正式发布前统一替换为 electron-log
- Synchronous file operations
- `style={{ color: '#xxx' }}` or any inline hardcoded colors
- Default exports
- `any` type

## Compact 指令
压缩对话时必须保留：
- 已修改的文件列表
- 当前阶段的进度和剩余任务
- 遇到的错误及解决方案
- 架构决策和理由