import type { PricingGridBlock as Props } from '@/payload-types'
import {
  sectionClass,
  anchor,
  aText,
  aBg,
  aDotGlow,
  aBorderHover,
  HEADING,
  CONTAINER,
  autoGrid,
  cx,
} from '../shared/styles'

export function PricingGridBlock({
  kicker,
  heading,
  intro,
  items,
  footnote,
  accent,
  appearance,
}: Props) {
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div className={CONTAINER}>
        {kicker && <div className={cx('kicker mb-5', aText(accent))}>{kicker}</div>}
        {heading && <h2 className={HEADING}>{heading}</h2>}
        {intro && <p className="mb-9 md:mb-15 max-w-[560px] text-xl text-muted-2">{intro}</p>}

        <div className={autoGrid(280)}>
          {(items ?? []).map((item, i) => (
            <div
              key={item.id || i}
              className={cx(
                'card-neon flex flex-col p-7.5 transition-colors duration-250',
                aBorderHover(item.accent),
                item.highlight && 'border-white/25 shadow-[0_0_30px_rgba(255,255,255,0.04)]',
              )}
            >
              <div className="mb-6 flex items-center gap-2.5">
                <span
                  className={cx('size-2.5 rounded-sm', aBg(item.accent), aDotGlow(item.accent))}
                />
                <h3 className="text-xl font-semibold">{item.name}</h3>
              </div>
              <div className="mt-auto flex flex-wrap items-baseline gap-2">
                <span className={cx('font-pixel text-[clamp(22px,3vw,30px)]', aText(item.accent))}>
                  {item.price}
                </span>
                {item.unit && <span className="text-[0.95rem] text-muted-2">{item.unit}</span>}
              </div>
              {item.note && (
                <p className="mt-3.5 text-[0.92rem] leading-normal text-faint">{item.note}</p>
              )}
            </div>
          ))}
        </div>

        {footnote && (
          <p className="mt-8.5 font-pixel text-[9px] leading-loose text-faint">{footnote}</p>
        )}
      </div>
    </section>
  )
}
