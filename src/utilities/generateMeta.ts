import type { Metadata } from 'next'

import type { Config, Media, Page } from '@/payload-types'

import { getServerSideURL } from './getURL'
import { mergeOpenGraph } from './mergeOpenGraph'

const SITE_NAME = 'Bifor House'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null) => {
  if (!image || typeof image !== 'object' || !('url' in image)) return undefined

  const serverUrl = getServerSideURL()
  const ogUrl = image.sizes?.og?.url

  return ogUrl ? serverUrl + ogUrl : image.url ? serverUrl + image.url : undefined
}

export const generateMeta = async (args: { doc: Partial<Page> | null }): Promise<Metadata> => {
  const { doc } = args

  const ogImage = getImageURL(doc?.meta?.image)

  const title = doc?.meta?.title
    ? doc.meta.title
    : doc?.title
      ? `${doc.title} · ${SITE_NAME}`
      : SITE_NAME

  const description = doc?.meta?.description || undefined

  return {
    description,
    openGraph: mergeOpenGraph({
      description: description || '',
      images: ogImage ? [{ url: ogImage }] : undefined,
      title,
      url: doc?.slug && doc.slug !== 'home' ? `/${doc.slug}` : '/',
    }),
    title,
  }
}
