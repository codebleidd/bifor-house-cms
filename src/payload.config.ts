import { postgresAdapter } from '@payloadcms/db-postgres'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'
import { resendAdapter } from '@payloadcms/email-resend'
// `@payloadcms/translations` is not a direct dependency; payload re-exports the
// language packs under `payload/i18n/*`.
import { pl } from 'payload/i18n/pl'

import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Users } from './collections/Users'
import { Footer } from './globals/Footer'
import { Navigation } from './globals/Navigation'
import { SiteSettings } from './globals/SiteSettings'
import { plugins } from './plugins'
import { richTextEditor } from './fields/richTextEditor'
import { getServerSideURL } from './utilities/getURL'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    // date-fns pattern rendered with the Polish locale, e.g. "22 września 2026, 10:57"
    dateFormat: 'd MMMM yyyy, HH:mm',
    components: {
      graphics: {
        Logo: '@/components/AdminGraphics#AdminLogo',
        Icon: '@/components/AdminGraphics#AdminIcon',
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '· Bifor House',
      icons: [
        { rel: 'icon', type: 'image/svg+xml', url: '/logo.svg' },
        { rel: 'icon', sizes: '32x32', url: '/favicon.ico' },
      ],
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 390,
          height: 844,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 834,
          height: 1112,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // Global default editor — every `richText` field inherits it.
  editor: richTextEditor,
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    // Dev: Drizzle pushes the schema on boot. Prod: run `pnpm migrate`.
    push: process.env.NODE_ENV !== 'production',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  email: resendAdapter({
    defaultFromAddress: process.env.EMAIL_FROM || 'rezerwacje@biforhouse.pl',
    defaultFromName: 'Bifor House',
    apiKey: process.env.RESEND_API_KEY || '',
  }),
  collections: [Pages, Media, Users],
  cors: [getServerSideURL()].filter(Boolean),
  globals: [Navigation, Footer, SiteSettings],
  i18n: {
    // Polish only: with `en` listed, browsers sending Accept-Language: en get the English pack.
    supportedLanguages: { pl },
    fallbackLanguage: 'pl',
    translations: {
      // plugin-redirects ships no Polish pack; without these the admin logs "key not found".
      pl: {
        'plugin-redirects': {
          customUrl: 'Własny adres URL',
          documentToRedirect: 'Dokument docelowy',
          fromUrl: 'Adres źródłowy (od)',
          internalLink: 'Link wewnętrzny',
          redirectType: 'Typ przekierowania',
          toUrlType: 'Rodzaj adresu docelowego',
        },
      },
    },
  },
  plugins,
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})
