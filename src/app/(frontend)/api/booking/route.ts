import { NextResponse } from 'next/server'

type BookingPayload = { name?: string; date?: string; people?: string; activity?: string }

/**
 * Booking form endpoint. Validates and logs — wire to e-mail / CRM here.
 * TODO: send via Resend/Nodemailer or store in a `bookings` collection.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as BookingPayload | null
  if (!body?.name || !body?.date) {
    return NextResponse.json({ ok: false, error: 'Brak wymaganych pól.' }, { status: 400 })
  }
  console.info('[booking]', body)
  return NextResponse.json({ ok: true })
}
