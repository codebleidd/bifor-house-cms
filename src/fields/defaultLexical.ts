import type { TextFieldSingleValidation } from 'payload'
import {
  BlockquoteFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnderlineFeature,
  UnorderedListFeature,
  lexicalEditor,
  type LinkFields,
} from '@payloadcms/richtext-lexical'

/**
 * Base editor feature set shared by every rich-text field.
 *
 * NOTE: this module must stay free of `@/blocks` imports — block configs may
 * import it, and the root editor (which does know about blocks) lives in
 * `@/fields/richTextEditor`.
 */
export const defaultFeatures = [
  ParagraphFeature(),
  HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
  UnorderedListFeature(),
  OrderedListFeature(),
  BlockquoteFeature(),
  UnderlineFeature(),
  BoldFeature(),
  ItalicFeature(),
  InlineToolbarFeature(),
  FixedToolbarFeature(),
  LinkFeature({
    enabledCollections: ['pages'],
    fields: ({ defaultFields }) => {
      const defaultFieldsWithoutUrl = defaultFields.filter((field) => {
        if ('name' in field && field.name === 'url') return false
        return true
      })

      return [
        ...defaultFieldsWithoutUrl,
        {
          name: 'url',
          type: 'text',
          admin: {
            condition: (_data, siblingData) => siblingData?.linkType !== 'internal',
          },
          label: ({ t }) => t('fields:enterURL'),
          required: true,
          validate: ((value, options) => {
            if ((options?.siblingData as LinkFields)?.linkType === 'internal') {
              return true // no validation needed, as no url should exist for internal links
            }
            return value ? true : 'URL jest wymagany'
          }) as TextFieldSingleValidation,
        },
      ]
    },
  }),
]

export const defaultLexical = lexicalEditor({ features: defaultFeatures })
