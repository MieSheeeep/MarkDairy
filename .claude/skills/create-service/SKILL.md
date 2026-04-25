---
name: create-service
description: Use when adding new IPC services for file operations, indexing, or any main-process functionality. Ensures proper async patterns, error handling, and service abstraction.
---

# IPC Service Pattern

## Architecture

```
Renderer Component
    → calls renderer service (src/renderer/services/)
        → sends IPC message (channel from src/shared/ipc-channels.ts)
            → handled by main service (src/main/services/)
                → performs file I/O or heavy work
            → returns result via IPC
        → renderer service returns typed result
    → component updates state
```

## Step 1: Define IPC Channel

```typescript
// src/shared/ipc-channels.ts
export const IPC = {
  DIARY: {
    GET_ENTRY: 'diary:get-entry',
    LIST_ENTRIES: 'diary:list-entries',
    SAVE_ENTRY: 'diary:save-entry',
    // ...
  },
  TASKS: {
    GET_LIST: 'tasks:get-list',
    // ...
  },
} as const
```

## Step 2: Main Process Handler

```typescript
// src/main/services/diary-service.ts
import { ipcMain } from 'electron'
import { readFile } from 'fs/promises'  // ALWAYS async
import matter from 'gray-matter'

export function registerDiaryHandlers(): void {
  ipcMain.handle(IPC.DIARY.GET_ENTRY, async (_event, notebook: string, filename: string) => {
    try {
      const filepath = path.join(diaryRoot, notebook, filename)
      const raw = await readFile(filepath, 'utf-8')
      const { data: frontmatter, content } = matter(raw)
      return { success: true, data: { frontmatter, content } }
    } catch (error) {
      return { success: false, error: String(error) }
    }
  })
}
```

## Step 3: Renderer Service

```typescript
// src/renderer/services/diary-service.ts
const { ipcRenderer } = window.electron

export const diaryService = {
  async getEntry(notebook: string, filename: string): Promise<DiaryEntry> {
    const result = await ipcRenderer.invoke(IPC.DIARY.GET_ENTRY, notebook, filename)
    if (!result.success) throw new Error(result.error)
    return result.data
  },
}
```

## Rules

1. All file I/O in main process only. Never in renderer.
2. All operations return `{ success: boolean, data?, error? }` — never throw across IPC.
3. File paths constructed with `path.join()`, never string concatenation.
4. Frontmatter parsing: if gray-matter fails, return content as-is with empty frontmatter. Never crash.
5. Debounce writes (500ms) to avoid excessive disk I/O.