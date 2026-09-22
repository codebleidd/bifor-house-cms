import type { GlobalAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache'

/**
 * Globals affect every route, so they are revalidated by cache tag.
 * The tag matches the one used by `getCachedGlobal`: `global_<slug>`.
 */
export const revalidateGlobal =
  (slug: string): GlobalAfterChangeHook =>
  ({ doc, req: { context, payload } }) => {
    if (context?.disableRevalidate) return doc

    try {
      payload.logger.info(`Revalidating global: ${slug}`)
      revalidateTag(`global_${slug}`, 'max')
    } catch (err) {
      payload.logger.warn(`Revalidate failed for global ${slug}: ${(err as Error).message}`)
    }

    return doc
  }
