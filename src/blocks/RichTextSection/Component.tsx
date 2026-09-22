import type { RichTextSectionBlock as Props } from '@/payload-types'
import RichText from '@/components/RichText'
import { sectionClass, anchor, CONTAINER } from '../shared/styles'

export function RichTextSectionBlock({ content, width, appearance }: Props) {
  return (
    <section id={anchor(appearance)} className={sectionClass(appearance)}>
      <div className={width === 'full' ? CONTAINER : 'max-w-[760px] mx-auto'}>
        <RichText data={content} />
      </div>
    </section>
  )
}
