# Claude Code

This project uses the Payload CMS skill at `.claude/skills/payload/`.
Start with `.claude/skills/payload/SKILL.md` for a quick reference, then see `.claude/skills/payload/reference/` for detailed docs.

# Bifor House — working rules

Dark neon-arcade site for a Kraków BYOB gaming venue, built as a **Payload CMS block
library**: editors compose pages from 12 blocks. Stack: Payload 3.x + Postgres + Next.js App
Router + TypeScript (strict) + Tailwind v4 + Radix UI.

Design specs live in `../design_handoff_bifor_blocks/` (`README.md`, `DESIGN_TOKENS.md`,
`BLOCK_SPECS.md`, `PAYLOAD_INTEGRATION.md`). `reference-implementation/` there is an
executable spec, not the deliverable.

## Rules

1. **Tokens are CSS.** Tailwind v4 `@theme` in `src/app/(frontend)/globals.css` is the config.
   No `tailwind.config.*`. Never hardcode a hex that already has a token.
2. **No dynamically built class names.** Every variant is a literal string in the lookup maps
   in `src/blocks/shared/styles.ts`, with a `purple` fallback.
3. **One registry.** A block is registered only in `src/blocks/index.ts` (config + component).
4. **Field names == component prop names.** Block components receive the Payload block object
   spread as props, typed by the generated interface (`interfaceName` on every block config;
   run `pnpm generate:types` after schema edits). Never hand-write block prop types.
5. **Server components by default.** Only interactive leaves get `'use client'`
   (CtaButton, BookingDialog/Provider, Navbar, FaqAccordion, MapFrame). TypeScript strict, no `any`
   except the single documented cast in `blocks/index.ts`. Postgres IDs are numbers.
6. **Shared before local.** Reuse `sectionClass`, `CONTAINER`, `GUTTER`, `HEADING`,
   `autoGrid`, the accent maps, `ctaArrayField`, `mediaField`.
7. **Interactive = Radix.** Dialogs, accordions, menus. Never hand-roll focus trapping.
8. **Media is optional everywhere.** No upload → striped `Placeholder` with caption.
9. **Only inline `style` for true runtime values** (marquee duration, live percentage).
10. **Motion respects `prefers-reduced-motion`** via one global rule.
11. **Polish for editors and visitors, English for code.**
12. **Accessibility is not optional.** 44px touch targets, visible focus rings, real
    `<button>`/`<a>`, one `h1` per page (hero or pageHeader).
13. **Don't invent business data.** Prices, hours, address, phone stay flagged with `*`.
14. **New blocks follow the pattern**: `src/blocks/<Name>/config.ts` + `Component.tsx`,
    `appearance` group last, a thumbnail SVG in `public/block-previews/`, regenerated types,
    and a seed entry so it's provably reachable.
15. **Schema changes need migrations for prod.** Dev uses `push`; before release run
    `pnpm migrate:create` and commit `src/migrations/`.

## Dev workflow

```bash
pnpm db:up          # Postgres 17 in Docker
pnpm dev            # schema pushed automatically in dev
pnpm seed           # admin user + globals + 5 pages using all 12 blocks
pnpm generate:types # after any schema change
pnpm typecheck && pnpm lint
```

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in `codebleidd/bifor-house-cms` (public), managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
