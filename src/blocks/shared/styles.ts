/**
 * Tailwind class maps. Tailwind only sees literal class names, so every
 * accent / spacing variant is a full literal string — never concatenated.
 */
import type { Accent } from './fields'

export type AccentKey = Accent | string | null | undefined
type AccentMap = Record<Accent, string>

export const accentText: AccentMap = {
  purple: 'text-neon-purple',
  cyan: 'text-neon-cyan',
  lime: 'text-neon-lime',
}
export const accentBg: AccentMap = {
  purple: 'bg-neon-purple',
  cyan: 'bg-neon-cyan',
  lime: 'bg-neon-lime',
}
export const accentBorder: AccentMap = {
  purple: 'border-neon-purple',
  cyan: 'border-neon-cyan',
  lime: 'border-neon-lime',
}
export const accentBorderHover: AccentMap = {
  purple: 'hover:border-neon-purple',
  cyan: 'hover:border-neon-cyan',
  lime: 'hover:border-neon-lime',
}
export const accentDotGlow: AccentMap = {
  purple: 'shadow-[0_0_12px_#b14dff]',
  cyan: 'shadow-[0_0_12px_#34e7ff]',
  lime: 'shadow-[0_0_12px_#c6ff44]',
}
export const accentTextGlow: AccentMap = {
  purple: 'drop-shadow-[0_0_18px_rgba(177,77,255,0.6)]',
  cyan: 'drop-shadow-[0_0_18px_rgba(52,231,255,0.6)]',
  lime: 'drop-shadow-[0_0_18px_rgba(198,255,68,0.55)]',
}
export const accentBloom: AccentMap = {
  purple: 'bg-[radial-gradient(circle,rgba(177,77,255,0.35),transparent_70%)]',
  cyan: 'bg-[radial-gradient(circle,rgba(52,231,255,0.35),transparent_70%)]',
  lime: 'bg-[radial-gradient(circle,rgba(198,255,68,0.3),transparent_70%)]',
}
export const accentTint: AccentMap = {
  purple: 'bg-neon-purple/5 border-neon-purple/30',
  cyan: 'bg-neon-cyan/5 border-neon-cyan/30',
  lime: 'bg-neon-lime/5 border-neon-lime/30',
}
export const accentInset: AccentMap = {
  purple: 'shadow-[inset_0_0_80px_rgba(177,77,255,0.25)]',
  cyan: 'shadow-[inset_0_0_80px_rgba(52,231,255,0.25)]',
  lime: 'shadow-[inset_0_0_80px_rgba(198,255,68,0.2)]',
}

const isAccent = (k: AccentKey): k is Accent => k === 'purple' || k === 'cyan' || k === 'lime'
const pick = (map: AccentMap, k: AccentKey) => map[isAccent(k) ? k : 'purple']

export const aText = (k: AccentKey) => pick(accentText, k)
export const aBg = (k: AccentKey) => pick(accentBg, k)
export const aBorder = (k: AccentKey) => pick(accentBorder, k)
export const aBorderHover = (k: AccentKey) => pick(accentBorderHover, k)
export const aDotGlow = (k: AccentKey) => pick(accentDotGlow, k)
export const aTextGlow = (k: AccentKey) => pick(accentTextGlow, k)
export const aBloom = (k: AccentKey) => pick(accentBloom, k)
export const aTint = (k: AccentKey) => pick(accentTint, k)
export const aInset = (k: AccentKey) => pick(accentInset, k)

/* ---- appearance group → classes ---- */
export type Appearance =
  | {
      paddingTop?: 'none' | 'small' | 'default' | 'large' | null
      paddingBottom?: 'none' | 'small' | 'default' | 'large' | null
      background?: 'none' | 'purpleWash' | 'cyanWash' | null
      anchorId?: string | null
    }
  | null
  | undefined

const PT = {
  none: 'pt-0',
  small: 'pt-6 md:pt-12',
  default: 'pt-16 md:pt-28',
  large: 'pt-24 md:pt-40',
}
const PB = {
  none: 'pb-0',
  small: 'pb-6 md:pb-12',
  default: 'pb-16 md:pb-28',
  large: 'pb-24 md:pb-40',
}
const BG = { none: '', purpleWash: 'bg-neon-purple/5', cyanWash: 'bg-neon-cyan/[0.04]' }

export const GUTTER = 'px-4 sm:px-8 lg:px-18'

export function sectionClass(appearance: Appearance, extra = ''): string {
  const pt = appearance?.paddingTop ?? 'default'
  const pb = appearance?.paddingBottom ?? 'default'
  const bg = appearance?.background ?? 'none'
  return cx(GUTTER, PT[pt] ?? PT.default, PB[pb] ?? PB.default, BG[bg] ?? '', extra)
}

export const anchor = (appearance: Appearance) => appearance?.anchorId || undefined

/* ---- shared type scale ---- */
export const HEADING =
  'text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-tight mb-[18px]'
export const PAGE_HEADING =
  'text-[clamp(2.4rem,7vw,5rem)] font-bold leading-[0.95] tracking-[-0.03em] mb-3.5'
export const INTRO = 'text-lg leading-relaxed text-muted max-w-[620px]'
export const CONTAINER = 'max-w-[1280px] mx-auto'

const GRID: Record<number, string> = {
  180: 'grid gap-[18px] grid-cols-[repeat(auto-fill,minmax(180px,1fr))]',
  220: 'grid gap-3 grid-cols-[repeat(auto-fill,minmax(220px,1fr))]',
  240: 'grid gap-[18px] grid-cols-[repeat(auto-fill,minmax(240px,1fr))]',
  280: 'grid gap-[18px] grid-cols-[repeat(auto-fill,minmax(280px,1fr))]',
  320: 'grid gap-[18px] grid-cols-[repeat(auto-fill,minmax(320px,1fr))]',
  360: 'grid gap-[18px] grid-cols-[repeat(auto-fill,minmax(360px,1fr))]',
}
const STEPS = [180, 220, 240, 280, 320, 360]

/** Snaps an editor-supplied px width to the nearest literal grid class. */
export function autoGrid(min: number | null | undefined = 280): string {
  const target = min ?? 280
  const nearest = STEPS.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a))
  return GRID[nearest]
}

export const pad2 = (n: number) => String(n).padStart(2, '0')

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}
