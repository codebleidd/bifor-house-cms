import type { Block } from 'payload'
import { accentField, appearanceField, kickerField } from '../shared/fields'

export const GameList: Block = {
  slug: 'gameList',
  interfaceName: 'GameListBlock',
  labels: { singular: 'Lista gier', plural: 'Listy gier' },
  imageURL: '/block-previews/game-list.svg',
  imageAltText: 'Pogrupowane listy tytułów w małych kartach',
  admin: { group: 'Treść' },
  fields: [
    {
      type: 'row',
      fields: [kickerField({ admin: { width: '50%' } }), accentField({ defaultValue: 'purple' })],
    },
    { name: 'heading', type: 'text', label: 'Nagłówek' },
    { name: 'intro', type: 'textarea', label: 'Wprowadzenie' },
    {
      name: 'groups',
      type: 'array',
      label: 'Kategorie',
      minRows: 1,
      labels: { singular: 'Kategoria', plural: 'Kategorie' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Nazwa kategorii',
              required: true,
              admin: { width: '60%', placeholder: 'Konsole · PS5' },
            },
            accentField({ admin: { width: '40%' } }),
          ],
        },
        { name: 'numbered', type: 'checkbox', label: 'Numeruj tytuły', defaultValue: true },
        {
          name: 'games',
          type: 'array',
          label: 'Tytuły',
          minRows: 1,
          labels: { singular: 'Tytuł', plural: 'Tytuły' },
          fields: [
            { name: 'name', type: 'text', label: 'Tytuł', required: true },
            {
              name: 'tag',
              type: 'text',
              label: 'Etykieta',
              admin: { description: 'Nadpisuje numer, np. "2-4 OS." albo "CO-OP".' },
            },
          ],
        },
      ],
    },
    appearanceField,
  ],
}
