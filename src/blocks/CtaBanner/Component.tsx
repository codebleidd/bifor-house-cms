import type { CtaBannerBlock as Props } from '@/payload-types'
import { CtaRow } from '../shared/CtaButton'
import { sectionClass, anchor, aBloom, aTint, HEADING, CONTAINER, cx } from '../shared/styles'

export function CtaBannerBlock({ heading, body, ctas, layout, accent, appearance }: Props) {
  const centered = layout === 'center'
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div
        className={cx(
          CONTAINER,
          'relative overflow-hidden rounded-3xl border p-10 md:p-14',
          aTint(accent),
          centered
            ? 'flex flex-col items-center gap-8 text-center'
            : 'flex flex-col md:flex-row md:items-center justify-between gap-8',
        )}
      >
        <div
          className={cx(
            'absolute -top-16 -right-16 size-64 rounded-full blur-2xl pointer-events-none',
            aBloom(accent),
          )}
        />
        <div className={cx('relative', centered ? 'max-w-[680px] mx-auto' : 'max-w-[520px]')}>
          <h2 className={cx(HEADING, 'mb-2 text-[clamp(1.6rem,3.5vw,2.4rem)]')}>{heading}</h2>
          {body && <p className="text-muted">{body}</p>}
        </div>
        <CtaRow ctas={ctas} className={cx('relative mt-0', centered && 'justify-center')} />
      </div>
    </section>
  )
}
