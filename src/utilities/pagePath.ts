import type { Page } from '@/payload-types'

/** Path of a populated page relationship, or undefined when it is empty or not populated. */
export function pagePath(page: number | Page | null | undefined): string | undefined {
  if (!page || typeof page !== 'object' || !page.slug) return undefined
  return page.slug === 'home' ? '/' : `/${page.slug}`
}
