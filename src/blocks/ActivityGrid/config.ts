import type { Block } from 'payload'
import { accentField, appearanceField, kickerField } from '../shared/fields'

export const ActivityGrid: Block = {
  slug: 'activityGrid',
  interfaceName: 'ActivityGridBlock',
  labels: { singular: 'Siatka atrakcji', plural: 'Siatki atrakcji' },
  imageURL: '/block-previews/activity-grid.svg',
  imageAltText: 'Siatka numerowanych kart z tytułem i opisem',
  admin: { group: 'Treść' },
  fields: [
    {
      type: 'row',
      fields: [kickerField({ admin: { width: '50%' } }), accentField({ defaultValue: 'lime' })],
    },
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'autoNumber',
      type: 'checkbox',
      label: 'Numeruj karty automatycznie (01, 02, 03…)',
      defaultValue: true,
    },
    {
      name: 'items',
      type: 'array',
      label: 'Atrakcje',
      minRows: 1,
      labels: { singular: 'Atrakcja', plural: 'Atrakcje' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', label: 'Nazwa', required: true, admin: { width: '50%' } },
            accentField(),
          ],
        },
        { name: 'desc', type: 'textarea', label: 'Opis', required: true },
        {
          name: 'badge',
          type: 'text',
          label: 'Własna etykieta',
          admin: {
            description: 'Nadpisuje automatyczny numer, np. "NEW".',
            condition: (data) => !data?.autoNumber,
          },
        },
      ],
    },
    {
      name: 'minCardWidth',
      type: 'number',
      label: 'Min. szerokość karty (px)',
      defaultValue: 280,
      min: 180,
      max: 480,
      admin: { description: 'Steruje liczbą kolumn — siatka sama się dopasuje (RWD).' },
    },
    appearanceField,
  ],
}
