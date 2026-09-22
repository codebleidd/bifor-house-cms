import type { FaqAccordionBlock as Props } from '@/payload-types'
import FaqAccordion from '@/components/FaqAccordion'
import { sectionClass, anchor, HEADING, CONTAINER } from '../shared/styles'

export function FaqAccordionBlock({ heading, items, accent, appearance }: Props) {
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div className={CONTAINER}>
        {heading && <h2 className={HEADING}>{heading}</h2>}
        <FaqAccordion items={items ?? []} accentKey={accent} />
      </div>
    </section>
  )
}
