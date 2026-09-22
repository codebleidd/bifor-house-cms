---
name: commit
description: >
  Create a git commit with a concise message following the project's commit format.
  Use when the user asks to commit, says "commit this", or invokes /commit.
user_invocable: true
disable-model-invocation: true
---

# Commit

## Rules

1. **Format**: `type: message`
   - type: feat, fix, refactor, chore, docs, test, style, perf
2. **Message must be concise** — one short line only, no body, no multi-line descriptions.
3. **NEVER add `Co-Authored-By` or any trailers** to the commit message.
4. **Stage only the relevant files** — do not use `git add -A` or `git add .`.

## Workflow

1. Run `git status` and `git diff --staged` (or `git diff` if nothing staged) to see what changed.
2. If nothing is staged, ask the user which files to include.
3. Draft a one-line commit message following the format above.
4. Stage the files and commit.
5. Show the result with `git log --oneline -1`.
