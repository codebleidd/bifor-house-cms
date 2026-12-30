import type { MapEmbedBlock as Props } from '@/payload-types'
import MapFrame from '@/components/MapFrame'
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
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
            {embedUrl && (
              <MapFrame
                src={embedUrl}
                title={heading || 'Mapa dojazdu'}
                dark={darkFilter ?? true}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
