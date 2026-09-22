import type { Block } from 'payload'
import {
  accentField,
  appearanceField,
  ctaArrayField,
  kickerField,
  mediaField,
  placeholderLabelField,
} from '../shared/fields'

export const TextWithMedia: Block = {
  slug: 'textWithMedia',
  interfaceName: 'TextWithMediaBlock',
  labels: { singular: 'Tekst ze zdjęciem', plural: 'Tekst ze zdjęciem' },
  imageURL: '/block-previews/text-with-media.svg',
  imageAltText: 'Dwie kolumny: tekst obok obrazu',
  admin: { group: 'Treść' },
  fields: [
    {
      type: 'row',
      fields: [kickerField({ admin: { width: '50%' } }), accentField({ defaultValue: 'cyan' })],
    },
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'body',
      type: 'richText',
      label: 'Treść',
      admin: { description: 'Akapity, pogrubienia i linki.' },
    },
    ctaArrayField({ maxRows: 1 }),
    {
      type: 'row',
      fields: [
        {
          name: 'mediaPosition',
          type: 'select',
          label: 'Pozycja zdjęcia',
          defaultValue: 'right',
          options: [
            { label: 'Po prawej', value: 'right' },
            { label: 'Po lewej', value: 'left' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'aspect',
          type: 'select',
          label: 'Proporcje zdjęcia',
          defaultValue: '4/3',
          options: [
            { label: 'Poziome 4:3', value: '4/3' },
            { label: 'Kwadrat 1:1', value: '1/1' },
            { label: 'Pionowe 3:4', value: '3/4' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    mediaField(),
    { ...placeholderLabelField, defaultValue: 'ZDJĘCIE WNĘTRZA LOKALU' },
    appearanceField,
  ],
}
