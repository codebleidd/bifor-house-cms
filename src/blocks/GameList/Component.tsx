import type { GameListBlock as Props } from '@/payload-types'
import {
  sectionClass,
  anchor,
  aText,
  aBg,
  aDotGlow,
  HEADING,
  CONTAINER,
  autoGrid,
  pad2,
  cx,
} from '../shared/styles'

export function GameListBlock({ kicker, heading, intro, groups, accent, appearance }: Props) {
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div className={CONTAINER}>
        {kicker && <div className={cx('kicker mb-5', aText(accent))}>{kicker}</div>}
        {heading && <h2 className={HEADING}>{heading}</h2>}
        {intro && <p className="mb-9 md:mb-15 max-w-[560px] text-xl text-muted-2">{intro}</p>}

        <div className={autoGrid(320)}>
          {(groups ?? []).map((group, gi) => (
            <div key={group.id || gi} className="card-neon p-7.5">
              <div className="mb-4 flex items-center gap-2.5 border-b border-white/10 pb-4">
                <span
                  className={cx('size-2.5 rounded-sm', aBg(group.accent), aDotGlow(group.accent))}
                />
                <h3 className="text-xl font-semibold">{group.title}</h3>
              </div>
              {(group.games ?? []).map((g, i) => (
                <div
                  key={g.id || i}
                  className="flex items-baseline gap-3 border-b border-white/5 py-2 last:border-0"
                >
                  {group.numbered && (
                    <span className="w-7 shrink-0 font-pixel text-[10px] text-faint">
                      {pad2(i + 1)}
                    </span>
                  )}
                  <span className="flex-1 text-muted">{g.name}</span>
                  {g.tag && (
                    <span
                      className={cx(
                        'shrink-0 text-right font-pixel text-[9px]',
                        aText(group.accent),
                      )}
                    >
                      {g.tag}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
