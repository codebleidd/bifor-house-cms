import type React from 'react'

import { notFound, redirect } from 'next/navigation'

import type { Page } from '@/payload-types'
import { getCachedDocumentById } from '@/utilities/getDocument'
import { getCachedRedirects } from '@/utilities/getRedirects'

interface Props {
  disableNotFound?: boolean
  url: string
}

const pathFor = (slug?: string | null) => (!slug || slug === 'home' ? '/' : `/${slug}`)

/* SSR-based dynamic redirects, driven by the redirects collection. */
export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getCachedRedirects()()

  const redirectItem = redirects.find((redirect) => redirect.from === url)

  if (redirectItem) {
    if (redirectItem.to?.url) {
      redirect(redirectItem.to.url)
    }

    const reference = redirectItem.to?.reference

    if (reference) {
      let page: Page | undefined

      if (typeof reference.value === 'object' && reference.value !== null) {
        page = reference.value as Page
      } else if (reference.value) {
        page = (await getCachedDocumentById('pages', String(reference.value))()) as Page | undefined
      }

      const redirectUrl = pathFor(page?.slug)

      if (redirectUrl) redirect(redirectUrl)
    }
  }

  if (disableNotFound) return null

  notFound()
}
