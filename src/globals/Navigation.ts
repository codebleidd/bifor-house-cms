import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidateGlobal'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Nawigacja',
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal('navigation')] },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Pozycje menu',
      labels: { singular: 'Pozycja', plural: 'Pozycje' },
      maxRows: 7,
      fields: [
        { name: 'label', type: 'text', label: 'Etykieta', required: true },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          label: 'Strona',
          required: true,
        },
      ],
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'Etykieta przycisku rezerwacji',
      defaultValue: 'ZAREZERWUJ',
    },
  ],
}
