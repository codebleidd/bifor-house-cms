import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '@/hooks/revalidateGlobal'

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  label: 'Ustawienia lokalu',
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal('siteSettings')] },
  fields: [
    { name: 'brandName', type: 'text', label: 'Nazwa', defaultValue: 'BIFOR HOUSE' },
    {
      type: 'row',
      fields: [
        { name: 'addressLine', type: 'text', label: 'Adres', admin: { width: '50%' } },
        { name: 'city', type: 'text', label: 'Miasto', admin: { width: '50%' } },
      ],
    },
    { name: 'entrance', type: 'text', label: 'Dopisek do adresu' },
    {
      type: 'row',
      fields: [
        { name: 'phone', type: 'text', label: 'Telefon', admin: { width: '50%' } },
        { name: 'email', type: 'email', label: 'E-mail', admin: { width: '50%' } },
      ],
    },
    {
      name: 'bookingActivities',
      type: 'array',
      label: 'Atrakcje w formularzu rezerwacji',
      labels: { singular: 'Atrakcja', plural: 'Atrakcje' },
      admin: { description: 'Zasila listę wyboru w oknie rezerwacji.' },
      fields: [{ name: 'name', type: 'text', label: 'Nazwa', required: true }],
    },
    {
      name: 'dataController',
      type: 'text',
      label: 'Administrator danych osobowych',
      admin: {
        description: 'Pełna nazwa firmy. Widoczna w informacji RODO pod formularzem zgłoszenia.',
      },
    },
    {
      name: 'privacyPolicy',
      type: 'relationship',
      relationTo: 'pages',
      label: 'Strona z polityką prywatności',
      admin: { description: 'Link pojawia się w stopce i pod formularzem zgłoszenia.' },
    },
  ],
}
