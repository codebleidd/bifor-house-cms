import { after, NextResponse } from 'next/server'
import { getPayload } from 'payload'

import config from '@payload-config'
import {
  bookingRequestCode,
  HONEYPOT_FIELD,
  parseBookingRequest,
} from '@/modules/booking/bookingRequest'
import { bookingRequestEmail } from '@/modules/booking/bookingRequestEmail'
import { clientIp, takeSendSlot } from '@/modules/booking/rateLimit'
import { sendTelegramAlert } from '@/modules/booking/telegramAlert'

const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status })

/** Emails a Booking Request to the venue, then alerts staff on Telegram. Nothing is stored, and guest details are never logged. */
export async function POST(req: Request) {
  const body: unknown = await req.json().catch(() => null)

  // Only bots see this field. Answer as if it worked, so they don't adapt.
  if ((body as Record<string, unknown> | null)?.[HONEYPOT_FIELD]) {
    return NextResponse.json({ ok: true })
  }

  const parsed = parseBookingRequest(body)
  if (!parsed.ok) return fail(400, parsed.error)

  if (!takeSendSlot(clientIp(req.headers))) {
    return fail(429, 'Wysłano zbyt wiele zgłoszeń. Spróbuj ponownie później.')
  }

  const code = bookingRequestCode()

  try {
    const to = process.env.BOOKING_EMAIL_TO
    if (!to) throw new Error('BOOKING_EMAIL_TO is not set')

    const payload = await getPayload({ config })
    await payload.sendEmail({
      to,
      replyTo: parsed.data.email || undefined,
      ...bookingRequestEmail(parsed.data, code),
    })
  } catch (err) {
    console.error('[booking] sending failed:', err)
    return fail(502, 'Nie udało się wysłać zgłoszenia. Spróbuj ponownie za chwilę.')
  }

  after(() => sendTelegramAlert(code))

  return NextResponse.json({ ok: true })
}
