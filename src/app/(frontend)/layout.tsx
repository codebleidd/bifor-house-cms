import type { Metadata, Viewport } from 'next'
import type React from 'react'

import { Press_Start_2P, Space_Grotesk } from 'next/font/google'
import { draftMode } from 'next/headers'
import Script from 'next/script'

import { AdminBar } from '@/components/AdminBar'
import BookingDialog from '@/components/BookingDialog'
import BookingProvider from '@/components/BookingProvider'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import CursorOrb from '@/components/CursorOrb'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { pagePath } from '@/utilities/pagePath'

import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const pressStart = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-press-start',
  display: 'swap',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  const [navigation, footer, settings] = await Promise.all([
    getCachedGlobal('navigation', 1)(),
    getCachedGlobal('footer', 0)(),
    getCachedGlobal('siteSettings', 1)(),
  ])

  const activities = settings?.bookingActivities
    ?.map((activity) => activity.name)
    .filter((name): name is string => Boolean(name))

  // Cookieless analytics (Umami). Off unless both variables are set, and never for previews.
  const { UMAMI_SCRIPT_URL, UMAMI_WEBSITE_ID } = process.env
  const analytics = !isEnabled && UMAMI_SCRIPT_URL && UMAMI_WEBSITE_ID

  return (
    <html className={`${spaceGrotesk.variable} ${pressStart.variable}`} lang="pl">
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/logo.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <BookingProvider activities={activities}>
          <AdminBar adminBarProps={{ preview: isEnabled }} />
          <div className="scanlines" />
          <CursorOrb />
          <Navbar navigation={navigation} brandName={settings?.brandName} />
          <main>{children}</main>
          <Footer footer={footer} settings={settings} />
          <BookingDialog
            dataController={settings?.dataController}
            privacyHref={pagePath(settings?.privacyPolicy)}
          />
        </BookingProvider>
        {analytics && <Script src={UMAMI_SCRIPT_URL} data-website-id={UMAMI_WEBSITE_ID} />}
      </body>
    </html>
  )
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#08060f',
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: 'Bifor House — konsole, simracing, planszówki, dart',
  description:
    'Bifor House — Krowoderska 58/4, Kraków. Lokal BYOB w centrum Krakowa: konsole, simracing, planszówki, dart i imprezy okolicznościowe.',
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
  },
}
