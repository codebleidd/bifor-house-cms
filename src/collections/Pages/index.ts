import type { CollectionConfig } from 'payload'

import { slugField } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { blockConfigs } from '@/blocks'
import { populatePublishedAt } from '@/hooks/populatePublishedAt'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

/**
 * Pages — the layout builder. `layout` is the blocks field that exposes the
 * whole Bifor House block library in the admin "Dodaj blok" picker.
 * The home page is the one with slug `home`; it is served at `/`.
 */
export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: { singular: 'Strona', plural: 'Strony' },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // Controls what gets populated by default when a page is referenced (e.g. by a CTA).
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug as string,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Tytuł',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Układ strony',
          description: 'Składaj stronę z gotowych bloków z biblioteki Bifor House.',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Bloki',
              labels: { singular: 'Blok', plural: 'Bloki' },
              blocks: blockConfigs,
              minRows: 1,
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
              overrides: { label: 'Tytuł meta' },
            }),
            MetaImageField({
              relationTo: 'media',
              overrides: {
                label: 'Obraz udostępniania (Open Graph)',
                admin: { description: 'Widoczny po udostępnieniu linku w social media.' },
              },
            }),
            MetaDescriptionField({ overrides: { label: 'Opis meta' } }),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Data publikacji',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // optimal for live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
