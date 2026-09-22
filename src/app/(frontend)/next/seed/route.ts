import { createLocalReq, getPayload } from 'payload'
import { headers } from 'next/headers'

import config from '@payload-config'
import { seed } from '@/seed'

export const maxDuration = 60 // Ta funkcja może działać maksymalnie 60 sekund

export async function POST(): Promise<Response> {
  const payload = await getPayload({ config })
  const requestHeaders = await headers()

  // Uwierzytelnienie na podstawie nagłówków żądania
  const { user } = await payload.auth({ headers: requestHeaders })

  if (!user) {
    return new Response('Akcja niedozwolona.', { status: 403 })
  }

  try {
    // Obiekt żądania Payload dla Local API — jedna transakcja, jeden użytkownik
    const payloadReq = await createLocalReq({ user }, payload)

    await seed({ payload, req: payloadReq })

    return Response.json({ success: true })
  } catch (e) {
    payload.logger.error({ err: e, message: 'Błąd podczas zasilania bazy danych' })
    return new Response('Błąd podczas zasilania bazy danych.', { status: 500 })
  }
}
