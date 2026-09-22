import type { MapEmbedBlock as Props } from '@/payload-types'
import { CtaRow } from '../shared/CtaButton'
import { sectionClass, anchor, aText, HEADING, CONTAINER, cx } from '../shared/styles'

export function MapEmbedBlock({
  kicker,
  heading,
  addressLine,
  addressNote,
  ctas,
  embedUrl,
  darkFilter,
  mapPosition,
  accent,
  appearance,
}: Props) {
  const mapFirst = mapPosition === 'left'
  const dark = darkFilter ?? true
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div className={cx(CONTAINER, 'grid items-center gap-10 md:grid-cols-2')}>
        <div className={mapFirst ? 'md:order-2' : 'md:order-1'}>
          {kicker && <div className={cx('kicker mb-5', aText(accent))}>{kicker}</div>}
          <h2 className={HEADING}>{heading}</h2>
          {(addressLine || addressNote) && (
            <>
              {addressLine && <p className="text-xl text-ink">{addressLine}</p>}
              {addressNote && <p className="text-muted-2">{addressNote}</p>}
            </>
          )}
          <CtaRow ctas={ctas} size="small" />
        </div>
        <div className={cx('order-last', mapFirst ? 'md:order-1' : 'md:order-2')}>
          <div
            className={cx(
              'aspect-[4/3] overflow-hidden rounded-2xl border border-white/10',
              dark && '[filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)_contrast(0.9)]',
            )}
          >
            {embedUrl && (
              <iframe
                title={heading || 'Mapa dojazdu'}
                src={embedUrl}
                className="size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
