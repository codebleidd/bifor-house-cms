import type { Block } from 'payload'
import { appearanceField } from '../shared/fields'

export const RichTextSection: Block = {
  slug: 'richTextSection',
  interfaceName: 'RichTextSectionBlock',
  labels: { singular: 'Blok tekstowy', plural: 'Bloki tekstowe' },
  imageURL: '/block-previews/rich-text.svg',
  imageAltText: 'Kolumna sformatowanego tekstu',
  admin: { group: 'Treść' },
  fields: [
    { name: 'content', type: 'richText', label: 'Treść', required: true },
    {
      name: 'width',
      type: 'select',
      label: 'Szerokość kolumny',
      defaultValue: 'narrow',
      options: [
        { label: 'Wąska (czytelna)', value: 'narrow' },
        { label: 'Pełna', value: 'full' },
      ],
    },
    appearanceField,
  ],
}
