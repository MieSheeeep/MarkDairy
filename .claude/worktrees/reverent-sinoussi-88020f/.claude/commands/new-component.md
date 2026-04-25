按照 @.claude/skills/create-component/SKILL.md 的规范，在 src/renderer/components/ 下创建一个新组件: $ARGUMENTS

要求：
- 创建组件文件夹，包含 index.ts、ComponentName.tsx、ComponentName.types.ts
- 使用 CSS 变量做主题（bg-[var(--bg-primary)] 等）
- Named export，在 index.ts 中 re-export
- TypeScript strict，Props 接口定义在 .types.ts 中
- 如果组件有复杂逻辑，创建 useComponentName.ts 自定义 hook
- 加入基本的 framer-motion 入场动画