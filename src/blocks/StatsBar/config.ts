import type { Block } from 'payload'
import { accentField, appearanceField } from '../shared/fields'

export const StatsBar: Block = {
  slug: 'statsBar',
  interfaceName: 'StatsBarBlock',
  labels: { singular: 'Pasek liczb', plural: 'Paski liczb' },
  imageURL: '/block-previews/stats-bar.svg',
  imageAltText: 'Rząd kafli z dużą wartością i podpisem',
  admin: { group: 'Akcenty' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek (opcjonalny)' },
    {
      name: 'items',
      type: 'array',
      label: 'Kafle',
      minRows: 2,
      maxRows: 6,
      labels: { singular: 'Kafel', plural: 'Kafle' },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'value',
              type: 'text',
              label: 'Wartość',
              required: true,
              admin: { width: '35%', placeholder: 'BYOB' },
            },
            {
              name: 'label',
              type: 'text',
              label: 'Podpis',
              required: true,
              admin: { width: '65%' },
            },
          ],
        },
        accentField(),
      ],
    },
    appearanceField,
  ],
}
