import type { Block } from 'payload'
import { appearanceField, ctaArrayField } from '../shared/fields'

export const HeroNeon: Block = {
  slug: 'heroNeon',
  interfaceName: 'HeroNeonBlock',
  labels: { singular: 'Hero — Neon', plural: 'Hero — Neon' },
  imageURL: '/block-previews/hero-neon.svg',
  imageAltText: 'Duży nagłówek na siatce synthwave z dwoma przyciskami',
  admin: { group: 'Nagłówki sekcji' },
  fields: [
    {
      name: 'badge',
      type: 'text',
      label: 'Plakietka (z pulsującą kropką)',
      defaultValue: 'LOKAL BYOB · KRAKÓW',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'lineOne',
          type: 'text',
          label: 'Wiersz 1 (wypełniony)',
          required: true,
          admin: { width: '50%' },
        },
        { name: 'lineTwo', type: 'text', label: 'Wiersz 2 (obrys)', admin: { width: '50%' } },
      ],
    },
    { name: 'subheading', type: 'textarea', label: 'Podtytuł' },
    ctaArrayField(),
    {
      name: 'effects',
      type: 'group',
      label: 'Efekty tła',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'showGrid',
              type: 'checkbox',
              label: 'Siatka synthwave',
              defaultValue: true,
              admin: { width: '33%' },
            },
            {
              name: 'showOrbs',
              type: 'checkbox',
              label: 'Świetlne kule',
              defaultValue: true,
              admin: { width: '33%' },
            },
            {
              name: 'fullHeight',
              type: 'checkbox',
              label: 'Pełna wysokość ekranu',
              defaultValue: true,
              admin: { width: '34%' },
            },
          ],
        },
      ],
    },
    appearanceField,
  ],
}
