import type { StatsBarBlock as Props } from '@/payload-types'
import {
  sectionClass,
  anchor,
  aText,
  aTextGlow,
  HEADING,
  CONTAINER,
  autoGrid,
  cx,
} from '../shared/styles'

export function StatsBarBlock({ heading, items, appearance }: Props) {
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div className={CONTAINER}>
        {heading && <h2 className={cx(HEADING, 'mb-7')}>{heading}</h2>}
        <div className={autoGrid(180)}>
          {(items ?? []).map((s, i) => (
            <div key={s.id || i} className="card-neon p-6 text-center">
              <div
                className={cx(
                  'mb-2.5 font-pixel text-[clamp(18px,2.4vw,26px)]',
                  aText(s.accent),
                  aTextGlow(s.accent),
                )}
              >
                {s.value}
              </div>
              <div className="mt-2.5 text-[0.9rem] text-muted-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
