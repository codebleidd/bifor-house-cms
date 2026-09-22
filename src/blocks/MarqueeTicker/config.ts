import type { Block } from 'payload'
import { accentField, appearanceField } from '../shared/fields'

export const MarqueeTicker: Block = {
  slug: 'marqueeTicker',
  interfaceName: 'MarqueeTickerBlock',
  labels: { singular: 'Pasek przewijany', plural: 'Paski przewijane' },
  imageURL: '/block-previews/marquee.svg',
  imageAltText: 'Poziomy pasek z przewijającym się tekstem',
  admin: { group: 'Akcenty' },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Hasła',
      minRows: 2,
      labels: { singular: 'Hasło', plural: 'Hasła' },
      defaultValue: [
        { text: 'PS5' },
        { text: 'SIMRACING' },
        { text: 'DART' },
        { text: 'PLANSZÓWKI' },
        { text: 'BYOB' },
        { text: 'IMPREZY' },
      ],
      fields: [{ name: 'text', type: 'text', label: 'Tekst hasła', required: true }],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'separator',
          type: 'text',
          label: 'Separator',
          defaultValue: '✦',
          admin: { width: '33%' },
        },
        {
          name: 'speed',
          type: 'number',
          label: 'Tempo (mniejsza wartość = szybciej)',
          defaultValue: 22,
          min: 5,
          max: 120,
          admin: { width: '33%' },
        },
        accentField({ defaultValue: 'purple', admin: { width: '34%' } }),
      ],
    },
    appearanceField,
  ],
}
