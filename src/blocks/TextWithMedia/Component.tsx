import type { TextWithMediaBlock as Props } from '@/payload-types'
import RichText from '@/components/RichText'
import BlockMedia from '../shared/BlockMedia'
import { CtaRow } from '../shared/CtaButton'
import { sectionClass, anchor, aText, HEADING, CONTAINER, cx } from '../shared/styles'

export function TextWithMediaBlock({
  kicker,
  heading,
  body,
  ctas,
  image,
  placeholderLabel,
  mediaPosition,
  aspect,
  accent,
  appearance,
}: Props) {
  const mediaFirst = mediaPosition === 'left'
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div className={cx(CONTAINER, 'grid items-center gap-10 md:gap-15 md:grid-cols-2')}>
        <div className={mediaFirst ? 'md:order-2' : 'md:order-1'}>
          {kicker && <div className={cx('kicker mb-5.5', aText(accent))}>{kicker}</div>}
          <h2 className={HEADING}>{heading}</h2>
          {body && <RichText data={body} />}
          <CtaRow ctas={ctas} size="small" />
        </div>
        <div className={cx('order-last', mediaFirst ? 'md:order-1' : 'md:order-2')}>
          <BlockMedia
            image={image}
            placeholderLabel={placeholderLabel}
            accentKey={accent}
            aspect={aspect ?? '4/3'}
          />
        </div>
      </div>
    </section>
  )
}
