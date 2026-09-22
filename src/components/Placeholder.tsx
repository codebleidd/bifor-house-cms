import { aText, aInset, cx, type AccentKey } from '@/blocks/shared/styles'

export const ASPECT = { '4/3': 'aspect-4/3', '1/1': 'aspect-square', '3/4': 'aspect-3/4' } as const
export type Aspect = keyof typeof ASPECT

type Props = { label?: string | null; accentKey?: AccentKey; aspect?: Aspect | string | null }

/** Striped stand-in shown until a real photo is uploaded. */
export default function Placeholder({ label, accentKey = 'purple', aspect = '4/3' }: Props) {
  const aspectClass = ASPECT[(aspect as Aspect) || '4/3'] ?? ASPECT['4/3']
  return (
    <div
      className={cx('relative rounded-[18px] overflow-hidden border border-white/10', aspectClass)}
    >
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#14101f_0,#14101f_12px,#100c1a_12px,#100c1a_24px)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-5 text-center font-pixel text-[10px] leading-loose text-faint whitespace-pre-line">
        <span className={cx('text-3xl', aText(accentKey))}>[ ]</span>
        {label}
      </div>
      <div className={cx('absolute inset-0 pointer-events-none', aInset(accentKey))} />
    </div>
  )
}
