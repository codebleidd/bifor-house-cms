import type { Block } from 'payload'
import { accentField, appearanceField, kickerField } from '../shared/fields'

export const PricingGrid: Block = {
  slug: 'pricingGrid',
  interfaceName: 'PricingGridBlock',
  labels: { singular: 'Cennik', plural: 'Cenniki' },
  imageURL: '/block-previews/pricing-grid.svg',
  imageAltText: 'Siatka kart z nazwą usługi i ceną',
  admin: { group: 'Treść' },
  fields: [
    {
      type: 'row',
      fields: [kickerField({ admin: { width: '50%' } }), accentField({ defaultValue: 'lime' })],
    },
    { name: 'heading', type: 'text', label: 'Nagłówek' },
    { name: 'intro', type: 'textarea', label: 'Wprowadzenie' },
    {
      name: 'items',
      type: 'array',
      label: 'Pozycje cennika',
      minRows: 1,
      labels: { singular: 'Pozycja', plural: 'Pozycje' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', label: 'Nazwa', required: true, admin: { width: '60%' } },
            accentField({ admin: { width: '40%' } }),
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'price',
              type: 'text',
              label: 'Cena',
              required: true,
              admin: { width: '50%', placeholder: '39 zł' },
            },
            {
              name: 'unit',
              type: 'text',
              label: 'Jednostka',
              admin: { width: '50%', placeholder: '/ godz. · stanowisko' },
            },
          ],
        },
        { name: 'note', type: 'text', label: 'Dopisek' },
        { name: 'highlight', type: 'checkbox', label: 'Wyróżnij tę pozycję', defaultValue: false },
      ],
    },
    {
      name: 'footnote',
      type: 'text',
      label: 'Przypis (pixelowa czcionka)',
      defaultValue: '* CENY ORIENTACYJNE — POTWIERDŹ AKTUALNĄ OFERTĘ PRZY REZERWACJI.',
    },
    appearanceField,
  ],
}
