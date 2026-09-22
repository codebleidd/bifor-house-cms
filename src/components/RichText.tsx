import type { SerializedBlockNode } from '@payloadcms/richtext-lexical'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import {
  RichText as LexicalRichText,
  type JSXConverter,
  type JSXConvertersFunction,
} from '@payloadcms/richtext-lexical/react'

import { blockComponents } from '@/blocks'

/**
 * Renders inline blocks (ctaBanner / statsBar / faqAccordion) dropped into rich text.
 *
 * The converter map is built lazily: `@/blocks` imports block components, which in
 * turn import this module, so `blockComponents` is not populated at module scope.
 */
let blockConverters: Record<string, JSXConverter<SerializedBlockNode>> | undefined

const getBlockConverters = () => {
  blockConverters ??= Object.fromEntries(
    Object.entries(blockComponents).map(([slug, Component]) => [
      slug,
      ({ node }: { node: SerializedBlockNode }) => <Component {...node.fields} />,
    ]),
  )

  return blockConverters
}

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  blocks: getBlockConverters(),
})

export default function RichText({
  data,
  className,
}: {
  data?: SerializedEditorState | null
  className?: string
}) {
  if (!data) return null

  return (
    <div className={className ? `rich-text ${className}` : 'rich-text'}>
      <LexicalRichText data={data} converters={converters} />
    </div>
  )
}
