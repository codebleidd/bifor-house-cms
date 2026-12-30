import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

/** Builds a minimal Lexical document (for seeding). A `## ` prefix makes a heading. */
export function richText(...paragraphs: string[]): DefaultTypedEditorState {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: paragraphs.map((paragraph) => {
        const isHeading = paragraph.startsWith('## ')
        const text = isHeading ? paragraph.slice(3) : paragraph
        return {
          ...(isHeading
            ? { type: 'heading', tag: 'h2' }
            : { type: 'paragraph', textFormat: 0, textStyle: '' }),
          version: 1,
          format: '',
          indent: 0,
          direction: 'ltr',
          children: [
            { type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' },
          ],
        }
      }),
    },
  } as unknown as DefaultTypedEditorState
}
