import type { ActivityGridBlock as Props } from '@/payload-types'
import ActivityCard from '@/components/ActivityCard'
import {
  sectionClass,
  anchor,
  aText,
  HEADING,
  CONTAINER,
  autoGrid,
  pad2,
  cx,
} from '../shared/styles'

export function ActivityGridBlock({
  kicker,
  heading,
  items,
  autoNumber,
  minCardWidth,
  accent,
  appearance,
}: Props) {
  const numbered = autoNumber ?? true
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div className={CONTAINER}>
        <div className="mb-7 md:mb-13">
          {kicker && <div className={cx('kicker mb-4', aText(accent))}>{kicker}</div>}
          {heading && <h2 className={cx(HEADING, 'mb-0')}>{heading}</h2>}
        </div>
        <div className={autoGrid(minCardWidth)}>
          {(items ?? []).map((item, i) => (
            <ActivityCard
              key={item.id || i}
              num={numbered ? pad2(i + 1) : item.badge || pad2(i + 1)}
              name={item.name}
              desc={item.desc}
              accentKey={item.accent}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
