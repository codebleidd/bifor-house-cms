import { getPayload } from 'payload'

import config from '@payload-config'
import { siteSettingsData } from './data/globals'
import { privacyPolicyPage } from './data/pages'

/**
 * `pnpm seed:privacy` — adds the privacy policy page and links it in the site settings.
 * Unlike `pnpm seed`, it is safe on a live site: it never changes an existing page, and it only
 * fills settings that are empty.
 */
try {
  const payload = await getPayload({ config })
  const context = { disableRevalidate: true }

  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: privacyPolicyPage.slug } },
    limit: 1,
    depth: 0,
  })
  const page =
    docs[0] ?? (await payload.create({ collection: 'pages', data: privacyPolicyPage, context }))
  payload.logger.info(
    docs[0] ? `— Strona już istnieje, bez zmian: /${page.slug}` : `✓ Strona dodana: /${page.slug}`,
  )

  const settings = await payload.findGlobal({ slug: 'siteSettings', depth: 0 })
  await payload.updateGlobal({
    slug: 'siteSettings',
    data: {
      dataController: settings.dataController || siteSettingsData.dataController,
      privacyPolicy: settings.privacyPolicy ?? page.id,
    },
    context,
  })
  payload.logger.info('✓ Ustawienia lokalu uzupełnione')
  process.exit(0)
} catch (err) {
  console.error(err)
  process.exit(1)
}
