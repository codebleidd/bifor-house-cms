import type { Block } from 'payload'
import { accentField, appearanceField, ctaArrayField } from '../shared/fields'

export const CtaBanner: Block = {
  slug: 'ctaBanner',
  interfaceName: 'CtaBannerBlock',
  labels: { singular: 'Banner CTA', plural: 'Bannery CTA' },
  imageURL: '/block-previews/cta-banner.svg',
  imageAltText: 'Podświetlony pasek z nagłówkiem i przyciskiem',
  admin: { group: 'Konwersja' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'body', type: 'textarea', label: 'Treść' },
    ctaArrayField({ maxRows: 2 }),
    {
      type: 'row',
      fields: [
        accentField({ defaultValue: 'lime' }),
        {
          name: 'layout',
          type: 'select',
          label: 'Układ',
          defaultValue: 'split',
          options: [
            { label: 'Tekst + przycisk obok', value: 'split' },
            { label: 'Wyśrodkowany', value: 'center' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    appearanceField,
  ],
}
