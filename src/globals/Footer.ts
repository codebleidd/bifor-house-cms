import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidateGlobal'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Stopka',
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal('footer')] },
  fields: [
    { name: 'blurb', type: 'textarea', label: 'Opis pod logo' },
    {
      name: 'hours',
      type: 'array',
      label: 'Godziny otwarcia',
      labels: { singular: 'Wiersz', plural: 'Wiersze' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'days', type: 'text', label: 'Dni', required: true, admin: { width: '50%' } },
            {
              name: 'hours',
              type: 'text',
              label: 'Godziny',
              required: true,
              admin: { width: '50%' },
            },
          ],
        },
      ],
    },
    {
      name: 'socials',
      type: 'array',
      label: 'Social media',
      labels: { singular: 'Link', plural: 'Linki' },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Nazwa',
              required: true,
              admin: { width: '40%' },
            },
            { name: 'url', type: 'text', label: 'URL', required: true, admin: { width: '60%' } },
          ],
        },
      ],
    },
    { name: 'legal', type: 'text', label: 'Linia prawna' },
    { name: 'footnote', type: 'text', label: 'Przypis (pixelowy)' },
  ],
}
