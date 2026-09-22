import { blockComponents, type LayoutBlock } from '@/blocks'

/** Walks page.layout and renders each block. Unknown types are skipped, not thrown. */
export default function RenderBlocks({ blocks }: { blocks?: LayoutBlock[] | null }) {
  if (!blocks?.length) return null

  return (
    <>
      {blocks.map((block, i) => {
        const Component = blockComponents[block.blockType]

        if (!Component) {
          if (process.env.NODE_ENV === 'development') {
            console.warn(`[RenderBlocks] Brak komponentu dla bloku: ${block.blockType}`)
          }
          return null
        }

        return <Component key={block.id || `${block.blockType}-${i}`} {...block} />
      })}
    </>
  )
}
