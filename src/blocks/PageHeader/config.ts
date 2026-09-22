import type { Block } from 'payload'
import { accentField, appearanceField, kickerField } from '../shared/fields'

export const PageHeader: Block = {
  slug: 'pageHeader',
  interfaceName: 'PageHeaderBlock',
  labels: { singular: 'Nagłówek podstrony', plural: 'Nagłówki podstron' },
  imageURL: '/block-previews/page-header.svg',
  imageAltText: 'Kicker, duży dwuwierszowy nagłówek i akapit',
  admin: { group: 'Nagłówki sekcji' },
  fields: [
    { type: 'row', fields: [kickerField({ admin: { width: '50%' } }), accentField()] },
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Wprowadzenie',
      admin: { description: 'Krótki akapit pod nagłówkiem.' },
    },
    appearanceField,
  ],
}
