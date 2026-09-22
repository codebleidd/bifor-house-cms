import type { ArrayField, Field, GroupField, SelectField, TextField, UploadField } from 'payload'

export type Accent = 'purple' | 'cyan' | 'lime'

export const ACCENTS: { label: string; value: Accent }[] = [
  { label: 'Fiolet (neon)', value: 'purple' },
  { label: 'Cyjan (neon)', value: 'cyan' },
  { label: 'Limonka (neon)', value: 'lime' },
]

/** Accent colour picker — maps to the class maps in styles.ts. */
export const accentField = (overrides: Partial<SelectField> = {}): SelectField =>
  ({
    name: 'accent',
    type: 'select',
    label: 'Kolor akcentu',
    defaultValue: 'purple',
    options: ACCENTS,
    admin: { width: '50%' },
    ...overrides,
  }) as SelectField

/** Small pixel-font "// KICKER" label above headings. */
export const kickerField = (overrides: Partial<TextField> = {}): TextField =>
  ({
    name: 'kicker',
    type: 'text',
    label: 'Kicker (mały pixelowy nadtytuł)',
    admin: { description: 'Np. "// NASZE ATRAKCJE". Zostaw puste, aby ukryć.' },
    ...overrides,
  }) as TextField

export const sectionHeaderFields: Field[] = [
  kickerField(),
  { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
  { name: 'intro', type: 'textarea', label: 'Wprowadzenie' },
]

const spacingOptions = [
  { label: 'Brak', value: 'none' },
  { label: 'Mały', value: 'small' },
  { label: 'Domyślny', value: 'default' },
  { label: 'Duży', value: 'large' },
]

/** Collapsed "Wygląd" group on every block: spacing, background wash, anchor. */
export const appearanceField: GroupField = {
  name: 'appearance',
  type: 'group',
  label: 'Wygląd',
  interfaceName: 'BlockAppearance',
  admin: { description: 'Odstępy, tło i zakotwiczenie sekcji.' },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'paddingTop',
          type: 'select',
          // Shared Postgres enum — keeps versioned block table identifiers under 63 chars.
          enumName: 'enum_appearance_padding',
          label: 'Odstęp górny',
          defaultValue: 'default',
          options: spacingOptions,
          admin: { width: '33%' },
        },
        {
          name: 'paddingBottom',
          type: 'select',
          enumName: 'enum_appearance_padding',
          label: 'Odstęp dolny',
          defaultValue: 'default',
          options: spacingOptions,
          admin: { width: '33%' },
        },
        {
          name: 'background',
          type: 'select',
          enumName: 'enum_appearance_background',
          label: 'Tło',
          defaultValue: 'none',
          options: [
            { label: 'Brak (ciemne)', value: 'none' },
            { label: 'Delikatny fiolet', value: 'purpleWash' },
            { label: 'Delikatny cyan', value: 'cyanWash' },
          ],
          admin: { width: '34%' },
        },
      ],
    },
    {
      name: 'anchorId',
      type: 'text',
      label: 'ID zakotwiczenia',
      admin: { description: 'Pozwala linkować do sekcji, np. "atrakcje" → /#atrakcje' },
    },
  ],
}

/** One CTA. `booking` opens the Radix dialog instead of navigating. */
export const ctaFields: Field[] = [
  {
    type: 'row',
    fields: [
      {
        name: 'label',
        type: 'text',
        label: 'Etykieta przycisku',
        required: true,
        admin: { width: '50%' },
      },
      {
        name: 'type',
        type: 'select',
        label: 'Działanie',
        required: true,
        defaultValue: 'booking',
        options: [
          { label: 'Otwórz rezerwację', value: 'booking' },
          { label: 'Link wewnętrzny', value: 'reference' },
          { label: 'Link zewnętrzny', value: 'custom' },
        ],
        admin: { width: '50%' },
      },
    ],
  },
  {
    name: 'reference',
    type: 'relationship',
    relationTo: 'pages',
    label: 'Strona docelowa',
    admin: { condition: (_, sibling) => sibling?.type === 'reference' },
  },
  {
    name: 'url',
    type: 'text',
    label: 'Adres URL',
    admin: { condition: (_, sibling) => sibling?.type === 'custom' },
  },
  {
    name: 'variant',
    type: 'select',
    label: 'Styl',
    defaultValue: 'lime',
    options: [
      { label: 'Wypełniony (lime)', value: 'lime' },
      { label: 'Wypełniony (cyan)', value: 'cyan' },
      { label: 'Obrys (cyan)', value: 'outline' },
    ],
  },
]

export const ctaArrayField = (overrides: Partial<ArrayField> = {}): ArrayField =>
  ({
    name: 'ctas',
    type: 'array',
    label: 'Przyciski akcji',
    labels: { singular: 'Przycisk', plural: 'Przyciski' },
    interfaceName: 'Cta',
    maxRows: 2,
    fields: ctaFields,
    admin: { initCollapsed: true },
    ...overrides,
  }) as ArrayField

/** Upload with graceful fallback — empty renders the striped Placeholder. */
export const mediaField = (overrides: Partial<UploadField> = {}): UploadField =>
  ({
    name: 'image',
    type: 'upload',
    relationTo: 'media',
    label: 'Zdjęcie',
    admin: { description: 'Puste = pokazuje pasiasty placeholder z podpisem.' },
    ...overrides,
  }) as UploadField

export const placeholderLabelField: TextField = {
  name: 'placeholderLabel',
  type: 'text',
  label: 'Podpis placeholdera',
  defaultValue: 'ZDJĘCIE',
  admin: {
    condition: (_, sibling) => !sibling?.image,
    description: 'Widoczny tylko dopóki nie wgrasz zdjęcia.',
  },
}
