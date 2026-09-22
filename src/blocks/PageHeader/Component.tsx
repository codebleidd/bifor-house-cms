import type { PageHeaderBlock as Props } from '@/payload-types'
import { sectionClass, anchor, aText, PAGE_HEADING, CONTAINER, cx } from '../shared/styles'

export function PageHeaderBlock({ kicker, heading, intro, accent, appearance }: Props) {
  return (
    <section
      id={anchor(appearance)}
      className={cx(sectionClass(appearance), 'pt-28! md:pt-40! pb-6! md:pb-12!')}
    >
      <div className={CONTAINER}>
        {kicker && <div className={cx('kicker mb-5', aText(accent))}>{kicker}</div>}
        <h1 className={PAGE_HEADING}>{heading}</h1>
        {intro && <p className="max-w-[560px] text-xl text-muted-2">{intro}</p>}
      </div>
    </section>
  )
}
