import type { Block } from 'payload'
import { accentField, appearanceField } from '../shared/fields'

export const FaqAccordion: Block = {
  slug: 'faqAccordion',
  interfaceName: 'FaqAccordionBlock',
  labels: { singular: 'FAQ', plural: 'FAQ' },
  imageURL: '/block-previews/faq.svg',
  imageAltText: 'Lista rozwijanych pytań',
  admin: { group: 'Treść' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', defaultValue: 'Częste pytania' },
    {
      name: 'items',
      type: 'array',
      label: 'Pytania',
      minRows: 1,
      labels: { singular: 'Pytanie', plural: 'Pytania' },
      admin: { initCollapsed: true },
      fields: [
        { name: 'question', type: 'text', label: 'Pytanie', required: true },
        { name: 'answer', type: 'textarea', label: 'Odpowiedź', required: true },
      ],
    },
    accentField({ defaultValue: 'cyan' }),
    appearanceField,
  ],
}
