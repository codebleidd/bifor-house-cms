import type { CollectionSlug, PayloadRequest } from 'payload'

import { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'

const collectionPrefixMap: Partial<Record<CollectionSlug, string>> = {
  pages: '',
}

type Props = {
  collection: keyof typeof collectionPrefixMap
  slug: string
  req: PayloadRequest
}

export const generatePreviewPath = ({ collection, slug }: Props) => {
  if (slug === undefined || slug === null) {
    return null
  }

  // The home page lives at `/`, every other page at `/<slug>`
  const path =
    slug === 'home' ? '/' : `${collectionPrefixMap[collection]}/${encodeURIComponent(slug)}`

  const encodedParams = new URLSearchParams({
    path,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  return `/next/preview?${encodedParams.toString()}`
}
