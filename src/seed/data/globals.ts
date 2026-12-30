import type { Footer, SiteSetting } from '@/payload-types'

type SeedSiteSettings = Omit<SiteSetting, 'id' | 'createdAt' | 'updatedAt' | 'globalType'>
type SeedFooter = Omit<Footer, 'id' | 'createdAt' | 'updatedAt' | 'globalType'>

/** `*` marks values the client must confirm — see reference bundle README "Open items". */
export const siteSettingsData: SeedSiteSettings = {
  brandName: 'BIFOR HOUSE',
  addressLine: 'ul. Krowoderska 58/4',
  city: 'Kraków',
  entrance: 'wejście od ul. Św. Teresy',
  bookingActivities: [
    { name: 'Konsole PS5' },
    { name: 'Simracing' },
    { name: 'Dart' },
    { name: 'Planszówki' },
    { name: 'Impreza okolicznościowa' },
  ],
  dataController: 'Fenrir Michał Tombarkiewicz',
}

export const footerData: SeedFooter = {
  blurb: 'Lokal BYOB w centrum Krakowa. Konsole, simracing, dart i planszówki.',
  hours: [
    { days: 'Pon–Czw', hours: '16–24 *' },
    { days: 'Pt–Sob', hours: '14–02 *' },
    { days: 'Niedz', hours: '14–24 *' },
  ],
  socials: [
    { label: 'Facebook', url: 'https://www.facebook.com/BiforHouse/' },
    { label: 'Instagram', url: 'https://www.instagram.com/biforhouse/' },
  ],
  legal: '© Bifor House · Wszelkie prawa zastrzeżone',
  footnote: '* GODZINY DO POTWIERDZENIA',
}

export const navigationLabels = {
  ctaLabel: 'ZAREZERWUJ',
  items: [
    { label: 'Start', slug: 'home' },
    { label: 'Cennik', slug: 'cennik' },
    { label: 'O nas', slug: 'o-nas' },
    { label: 'Lista gier', slug: 'lista-gier' },
  ],
} as const
