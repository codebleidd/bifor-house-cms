import type { Metadata } from 'next'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  locale: 'pl_PL',
  description:
    'Bifor House — lokal BYOB w centrum Krakowa: konsole, simracing, planszówki, dart i imprezy okolicznościowe.',
  siteName: 'Bifor House',
  title: 'Bifor House — konsole, simracing, planszówki, dart',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
  }
}
