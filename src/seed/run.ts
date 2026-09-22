import { getPayload } from 'payload'

import config from '@payload-config'
import { seed } from './index'

/**
 * Standalone entry point for `pnpm seed` (`payload run src/seed/run.ts`).
 * `payload run` imports this module and exits when the import settles, so the
 * work must happen in a top-level await rather than a fire-and-forget promise.
 */
try {
  const payload = await getPayload({ config })
  await seed({ payload })
  process.exit(0)
} catch (err) {
  console.error(err)
  process.exit(1)
}
