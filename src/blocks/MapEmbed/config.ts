import type { Block } from 'payload'
import { accentField, appearanceField, ctaArrayField, kickerField } from '../shared/fields'

export const MapEmbed: Block = {
  slug: 'mapEmbed',
  interfaceName: 'MapEmbedBlock',
  labels: { singular: 'Mapa dojazdu', plural: 'Mapy dojazdu' },
  imageURL: '/block-previews/map-embed.svg',
  imageAltText: 'Adres obok osadzonej mapy',
  admin: { group: 'Kontakt' },
  fields: [
    {
      type: 'row',
      fields: [kickerField({ admin: { width: '50%' } }), accentField({ defaultValue: 'cyan' })],
    },
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    { name: 'addressLine', type: 'text', label: 'Adres' },
    { name: 'addressNote', type: 'text', label: 'Dopisek do adresu' },
    ctaArrayField({ maxRows: 1 }),
    {
      name: 'embedUrl',
      type: 'text',
      label: 'URL osadzenia Google Maps',
      required: true,
      admin: { description: 'Google Maps → Udostępnij → Umieść mapę → skopiuj wartość src.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'darkFilter',
          type: 'checkbox',
          label: 'Ciemny filtr mapy',
          defaultValue: true,
          admin: { width: '50%' },
        },
        {
          name: 'mapPosition',
          type: 'select',
          label: 'Pozycja mapy',
          defaultValue: 'right',
          options: [
            { label: 'Po prawej', value: 'right' },
            { label: 'Po lewej', value: 'left' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    appearanceField,
  ],
}
