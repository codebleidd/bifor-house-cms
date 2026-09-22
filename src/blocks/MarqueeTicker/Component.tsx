import type { MarqueeTickerBlock as Props } from '@/payload-types'
import { aText, anchor, cx } from '../shared/styles'

export function MarqueeTickerBlock({ items, separator, speed, accent, appearance }: Props) {
  const sep = separator || '✦'
  const text = (items ?? [])
    .map((i) => i.text)
    .filter(Boolean)
    .join(' ' + sep + ' ')
  if (!text) return null
  // The track loops by sliding exactly one half (-50%), so each half must be wider than the
  // viewport or a gap shows on the right. The pixel font is ~1em (13px) per glyph; repeat the
  // items until a half is at least ~4000px wide, which covers 4K displays.
  const unit = text + ' ' + sep + ' '
  const repeats = Math.max(2, Math.ceil(4000 / (unit.length * 13)))
  const line = unit.repeat(repeats)
  // `speed` was tuned for the old two-copy half (speed s per 2 passes). Scale by the actual
  // repeat count so the pace is independent of viewport/item count, then slow it ~25%.
  const duration = ((speed ?? 22) / 2) * 1.3 * repeats

  return (
    <div
      id={anchor(appearance)}
      className="overflow-hidden border-y border-white/10 bg-neon-purple/[0.06] py-4"
    >
      <div
        className={cx('flex w-max animate-marquee font-pixel text-[13px] whitespace-nowrap', aText(accent))}
        style={{ animationDuration: duration + 's' }}
      >
        {/* No padding on the halves: the seam must match the in-line separator spacing exactly. */}
        <span>{line}</span>
        <span>{line}</span>
      </div>
    </div>
  )
}
