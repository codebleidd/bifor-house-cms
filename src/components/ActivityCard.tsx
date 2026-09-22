import { aText, aTextGlow, aBloom, aBorderHover, cx, type AccentKey } from '@/blocks/shared/styles'

type Props = { num: string; name: string; desc: string; accentKey?: AccentKey }

/** Hover-animated attraction card — pure CSS, server component. */
export default function ActivityCard({ num, name, desc, accentKey = 'purple' }: Props) {
  return (
    <div
      className={cx(
        'group card-neon relative overflow-hidden p-7 transition-[transform,border-color] duration-250 hover:-translate-y-1.5',
        aBorderHover(accentKey),
      )}
    >
      <div
        className={cx(
          'font-pixel text-[clamp(28px,4vw,40px)] mb-5.5 opacity-90',
          aText(accentKey),
          aTextGlow(accentKey),
        )}
      >
        {num}
      </div>
      <h3 className="text-2xl font-bold mb-2.5">{name}</h3>
      <p className="text-base leading-relaxed text-muted-2">{desc}</p>
      <div
        className={cx(
          'absolute -bottom-8 -right-8 size-30 rounded-full pointer-events-none',
          aBloom(accentKey),
        )}
      />
    </div>
  )
}
