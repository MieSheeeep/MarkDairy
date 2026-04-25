---
name: create-component
description: Use when creating new React components for MarkDiary. Ensures consistent file structure, CSS variable usage, TypeScript types, and accessibility.
---

# Component Creation Conventions

## File Structure

Every component gets its own folder:

```
src/renderer/components/[ModuleName]/[ComponentName]/
├── index.ts              # Re-export
├── ComponentName.tsx     # Main component
├── ComponentName.types.ts # Props and local types
└── useComponentName.ts   # Custom hook (if has complex logic)
```

## Template

```tsx
import { type FC } from 'react'
import { motion } from 'framer-motion'

interface ComponentNameProps {
  // All props typed, no `any`
}

export const ComponentName: FC<ComponentNameProps> = ({ ...props }) => {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Content */}
    </div>
  )
}
```

## Rules

1. Colors: Use Tailwind arbitrary values with CSS variables: `bg-[var(--bg-primary)]`, `text-[var(--text-secondary)]`
2. Never use hex colors directly in className or style
3. All interactive elements need keyboard support (tabIndex, onKeyDown)
4. Lists > 50 items must use @tanstack/virtual
5. Animations via framer-motion, only transform/opacity properties
6. Named exports only, re-export from index.ts
7. Props interface in separate .types.ts file