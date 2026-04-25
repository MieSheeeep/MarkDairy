---
name: data-format
description: Use when working with diary files, task files, frontmatter, or index caches. Ensures compliance with MarkDiary data format spec. Trigger on any file read/write, frontmatter manipulation, or index update.
---

# MarkDiary Data Format Reference

## Diary Frontmatter Schema

```yaml
---
created: ISO8601+timezone        # REQUIRED. Auto-set on creation.
modified: ISO8601+timezone       # Auto-maintained on save.
title: string                    # Optional. Fallback: first line of content.
mood: 1-5 integer                # Optional.
weather: string                  # Optional.
location:                        # Optional.
  name: string
  lat: number
  lng: number
tags: string[]                   # Optional.
wordcount: integer               # Auto-maintained.
tasks: { total: int, done: int } # Auto-maintained. Count of checkboxes in body.
attachments:                     # Auto-maintained.
  - file: string                 # Filename in attachment folder
    ocr: string                  # OCR text (empty string if not processed)
linked_tasks:                    # Auto-maintained by AI features.
  - list: string
    task: string
---
```

## File Naming

- Diary: `YYYY-MM-DD[suffix].md` — suffix is optional, freeform
- Extract date: `/^(\d{4}-\d{2}-\d{2})/`
- Attachment folder: same name without .md extension

## Frontmatter Parsing Rules

1. Use gray-matter for parsing
2. If parsing fails: treat entire file as body, frontmatter = {}
3. Never crash on malformed YAML
4. On save: preserve unknown fields (don't strip user-added custom fields)
5. `created` must be set if missing (use file creation time or current time)

## Task File Format

```markdown
- [ ] Task title #priority 📅YYYY-MM-DD
  > Description line (blockquote)
```

Inline markers: 📅 due date, 🔁 repeat rule, #优先 priority tag, ✅ completion date

## Index Cache (diary-index.json)

Always derivable from .md files. Include `version` field for migration.
Never store content/body in index — only frontmatter fields.