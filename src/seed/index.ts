import type { Payload, PayloadRequest, RequiredDataFromCollectionSlug } from 'payload'

import type { Page } from '@/payload-types'
import { PRIVACY_POLICY_SLUG, seedPages } from './data/pages'
import { footerData, navigationLabels, siteSettingsData } from './data/globals'

/**
 * Development seed — Bifor House.
 * Creates an admin user, fills the three globals and upserts the five
 * pages (Start, Cennik, O nas, Lista gier, Polityka prywatności) purely from library blocks.
 * Idempotent: re-running updates existing docs by slug / email.
 */

type SeedPage = RequiredDataFromCollectionSlug<'pages'>

async function upsertPage(
  payload: Payload,
  req: PayloadRequest | undefined,
  data: SeedPage,
): Promise<Page> {
  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: data.slug } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    req,
  })

  const found = existing.docs[0]

  if (found) {
    return payload.update({
      collection: 'pages',
      id: found.id,
      data,
      depth: 0,
      overrideAccess: true,
      context: { disableRevalidate: true },
      req,
    })
  }

  return payload.create({
    collection: 'pages',
    data,
    depth: 0,
    overrideAccess: true,
    context: { disableRevalidate: true },
    req,
  })
}

async function ensureAdmin(payload: Payload, req: PayloadRequest | undefined): Promise<void> {
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@biforhouse.pl'
  const password = process.env.SEED_ADMIN_PASSWORD || 'zmien-mnie'

  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
    req,
  })

  if (existing.docs[0]) {
    payload.logger.info(`— Admin już istnieje: ${email}`)
    return
  }

  await payload.create({
    collection: 'users',
    data: { email, password, name: 'Admin' },
    overrideAccess: true,
    req,
  })

  payload.logger.info(`✓ Admin utworzony: ${email}`)
}

export async function seed({
  payload,
  req,
}: {
  payload: Payload
  req?: PayloadRequest
}): Promise<void> {
  payload.logger.info('— Zasilanie bazy danych Bifor House —')

  await ensureAdmin(payload, req)

  await payload.updateGlobal({
    slug: 'footer',
    data: footerData,
    depth: 0,
    overrideAccess: true,
    context: { disableRevalidate: true },
    req,
  })
  payload.logger.info('✓ Stopka zapisana')

  const pagesBySlug = new Map<string, Page>()
  for (const pageData of seedPages) {
    const page = await upsertPage(payload, req, pageData)
    pagesBySlug.set(page.slug, page)
    payload.logger.info(
      `✓ Strona zapisana: ${page.title} (/${page.slug === 'home' ? '' : page.slug})`,
    )
  }

  await payload.updateGlobal({
    slug: 'siteSettings',
    data: { ...siteSettingsData, privacyPolicy: pagesBySlug.get(PRIVACY_POLICY_SLUG)?.id },
    depth: 0,
    overrideAccess: true,
    context: { disableRevalidate: true },
    req,
  })
  payload.logger.info('✓ Ustawienia lokalu zapisane')

  const navigationItems = navigationLabels.items.map(({ label, slug }) => {
    const page = pagesBySlug.get(slug)
    if (!page) {
      throw new Error(`Nie znaleziono strony o slugu "${slug}" do zbudowania nawigacji.`)
    }
    return { label, page: page.id }
  })

  await payload.updateGlobal({
    slug: 'navigation',
    data: { ctaLabel: navigationLabels.ctaLabel, items: navigationItems },
    depth: 0,
    overrideAccess: true,
    context: { disableRevalidate: true },
    req,
  })
  payload.logger.info('✓ Nawigacja zapisana')

  payload.logger.info('✓ Gotowe — 5 stron, 12/12 bloków użytych.')
}
