import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Page as PageType } from '@/payload-types'

import RenderBlocks from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { generateMeta } from '@/utilities/generateMeta'

type Args = {
  params: Promise<{
    slug?: string[]
  }>
}

const queryPageBySlug = cache(async ({ slug }: { slug: string }): Promise<PageType | null> => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    depth: 2,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })

  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
    where: {
      _status: {
        equals: 'published',
      },
    },
  })

  return pages.docs
    .filter((page) => Boolean(page?.slug))
    .map((page) => (page.slug === 'home' ? { slug: [] } : { slug: [page.slug!] }))
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = [] } = await paramsPromise
  const pageSlug = slug.length ? slug.join('/') : 'home'
  const url = pageSlug === 'home' ? '/' : `/${pageSlug}`

  const page = await queryPageBySlug({ slug: pageSlug })

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  return (
    <>
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderBlocks blocks={page.layout} />
    </>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = [] } = await paramsPromise
  const pageSlug = slug.length ? slug.join('/') : 'home'
  const page = await queryPageBySlug({ slug: pageSlug })

  if (!page) return {}

  return generateMeta({ doc: page })
}
