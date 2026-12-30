const LIMIT = 5
const WINDOW_MS = 10 * 60 * 1000

/** Send times per visitor. In memory only: the site runs as a single process on one server. */
const sends = new Map<string, number[]>()

/**
 * The address our reverse proxy saw. The proxy appends it to `X-Forwarded-For`, so only the
 * last entry can be trusted: anything before it was sent by the client.
 */
export function clientIp(headers: Headers): string {
  return headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || 'unknown'
}

/** Records a send for this visitor, or returns false when they are over the limit. */
export function takeSendSlot(ip: string): boolean {
  const cutoff = Date.now() - WINDOW_MS

  // Forget expired entries, so addresses are not kept longer than needed.
  for (const [key, times] of sends) {
    const recent = times.filter((time) => time > cutoff)
    if (recent.length) sends.set(key, recent)
    else sends.delete(key)
  }

  const recent = sends.get(ip) ?? []
  if (recent.length >= LIMIT) return false
  sends.set(ip, [...recent, Date.now()])
  return true
}
