import { BlocksFeature, lexicalEditor } from '@payloadcms/richtext-lexical'

import { blockConfigs, inlineBlockSlugs } from '@/blocks'
import { defaultFeatures } from './defaultLexical'

/** The subset of the block library an editor may drop inside rich text. */
const richTextBlocks = blockConfigs.filter((block) =>
  (inlineBlockSlugs as string[]).includes(block.slug),
)

/**
 * The root editor. Block configs must NOT import this module (they would create
 * a cycle); they declare plain `type: 'richText'` fields and inherit it.
 */
export const richTextEditor = lexicalEditor({
  features: [...defaultFeatures, BlocksFeature({ blocks: richTextBlocks })],
})
