<!-- .claude/commands/new-service.md -->
按照 @.claude/skills/create-service/SKILL.md 的规范，
创建一个新的 IPC 服务: $ARGUMENTS

包含：IPC channel 定义、主进程 handler、渲染进程 service wrapper。
所有操作 async，错误不跨 IPC 抛出。