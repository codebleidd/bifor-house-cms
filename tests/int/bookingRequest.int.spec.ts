// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { POST } from '@/app/(frontend)/api/booking/route'

type ResendEmail = {
  to: string
  from: string
  reply_to: string
  subject: string
  html: string
  text: string
}

/** The body of a Bot API sendMessage call. */
type TelegramMessage = {
  chat_id: string
  text: string
  parse_mode?: string
  disable_notification?: boolean
}

const TOKEN = '123456:test-token'
const CHAT_ID = '-1001234567890'
const INBOX = 'inbox@example.com'
const realFetch = globalThis.fetch

/** Work Next.js would run once the guest has their response. */
const background = vi.hoisted(() => [] as (() => Promise<void>)[])
vi.mock('next/server', async (importOriginal) => ({
  ...(await importOriginal<typeof import('next/server')>()),
  after: (task: () => Promise<void>) => background.push(task),
}))
const finishBackground = async () => {
  for (const task of background.splice(0)) await task()
}

let sent: ResendEmail[]
let resendResponse: () => Response
let telegram: TelegramMessage[]
let telegramResponse: () => Response
let ipCounter = 0

/** Every test gets its own visitor, so the rate limit never leaks between tests. */
const nextIp = () => `203.0.113.${++ipCounter}`

const validRequest = {
  name: 'Anna Nowak',
  phone: '+48 600 700 800',
  email: 'anna@example.com',
  date: '2027-01-15',
  time: '20:30',
  people: '4',
  activity: 'Simracing',
  details: 'Urodziny, chcemy zagrać w F1.',
}

function submit(body: unknown, ip = nextIp()) {
  return POST(
    new Request('http://localhost/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  )
}

beforeEach(() => {
  sent = []
  resendResponse = () => Response.json({ id: '49a3999c-0ce1-4ea6-ab68-afcd6dc2e794' })
  telegram = []
  telegramResponse = () => Response.json({ ok: true, result: { message_id: 1 } })
  background.length = 0
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-10T12:00:00Z') })
  vi.stubEnv('BOOKING_EMAIL_TO', INBOX)
  vi.stubEnv('TELEGRAM_BOT_TOKEN', TOKEN)
  vi.stubEnv('TELEGRAM_CHAT_ID', CHAT_ID)
  // Faked: the HTTP APIs of Resend and Telegram (and `after` above, which needs a Next.js server).
  vi.stubGlobal('fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    if (String(input).startsWith('https://api.telegram.org/')) {
      expect(String(input)).toBe(`https://api.telegram.org/bot${TOKEN}/sendMessage`)
      telegram.push(JSON.parse(String(init?.body)))
      init?.signal?.throwIfAborted()
      return telegramResponse()
    }
    if (String(input) !== 'https://api.resend.com/emails') return realFetch(input, init)
    sent.push(JSON.parse(String(init?.body)))
    return resendResponse()
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('POST /api/booking', () => {
  it('emails a Booking Request to the venue inbox with everything the guest entered', async () => {
    const res = await submit(validRequest)

    expect(res.status).toBe(200)
    expect(sent).toHaveLength(1)
    expect(sent[0].to).toBe(INBOX)
    expect(sent[0].reply_to).toBe('anna@example.com')
    for (const value of [
      'Anna Nowak',
      '+48 600 700 800',
      'anna@example.com',
      '15.01.2027',
      '20:30',
      '4',
      'Simracing',
      'Urodziny, chcemy zagrać w F1.',
    ]) {
      expect(sent[0].text).toContain(value)
      expect(sent[0].html).toContain(value)
    }
    expect(sent[0].html).toContain('href="tel:+48600700800"')
  })

  it('starts the subject with a code made of the Kraków time the request was sent', async () => {
    vi.setSystemTime(new Date('2027-01-10T23:05:09Z'))
    await submit(validRequest)

    expect(sent[0].subject).toBe(
      '[BOOKING 2027-01-11 00:05:09] Zgłoszenie: Simracing, 15.01.2027 — Anna Nowak',
    )
  })

  it('marks an optional time, email and details as not provided', async () => {
    const res = await submit({ ...validRequest, time: '', email: '', details: '' })

    expect(res.status).toBe(200)
    expect(sent[0].text).toContain('Godzina: nie podano')
    expect(sent[0].text).toContain('E-mail: nie podano')
    expect(sent[0].text).toContain('Dodatkowe informacje: nie podano')
    expect(sent[0].reply_to).toBe('')
  })

  it('shows guest-supplied markup as text and keeps line breaks', async () => {
    await submit({ ...validRequest, details: '<img src=x onerror=alert(1)>\nDruga linia' })

    expect(sent[0].html).not.toContain('<img')
    expect(sent[0].html).toContain('&lt;img src=x onerror=alert(1)&gt;<br>Druga linia')
  })

  it.each([
    ['a missing name', { name: ' ' }, 'imię'],
    ['a name over 100 characters', { name: 'a'.repeat(101) }, 'imię'],
    ['a name with a line break', { name: 'Anna\nBcc: x@example.com' }, 'imię'],
    ['a missing phone', { phone: '' }, 'telefon'],
    ['a phone with letters', { phone: 'zadzwoń 600700800' }, 'telefon'],
    ['a phone that is too short', { phone: '12345' }, 'telefon'],
    ['a malformed email', { email: 'anna@' }, 'e-mail'],
    ['a missing date', { date: '' }, 'dat'],
    ['a date that does not exist', { date: '2027-02-30' }, 'dat'],
    ['a past date', { date: '2027-01-09' }, 'dat'],
    ['an impossible time', { time: '25:00' }, 'godzin'],
    ['zero people', { people: '0' }, 'osób'],
    ['a fractional number of people', { people: '2.5' }, 'osób'],
    ['a missing activity', { activity: '' }, 'atrakcj'],
    ['details over 1000 characters', { details: 'a'.repeat(1001) }, 'informacj'],
  ])('rejects %s, naming the field, without sending', async (_case, override, field) => {
    const res = await submit({ ...validRequest, ...override })

    expect(res.status).toBe(400)
    expect((await res.json()).error.toLowerCase()).toContain(field)
    expect(sent).toHaveLength(0)
  })

  it.each([['not json'], ['null'], ['[]'], ['"text"']])('rejects the body %s', async (body) => {
    expect((await submit(body)).status).toBe(400)
    expect(sent).toHaveLength(0)
  })

  it.each(['600700800', '+44 20 7946 0958', '(12) 345-67-89', '(+44) 20 7946 0958', '030/1234567'])(
    'accepts the phone number %s',
    async (phone) => {
      expect((await submit({ ...validRequest, phone })).status).toBe(200)
    },
  )

  it('makes a tappable number out of +44 (0)20…, where the (0) is not dialled from abroad', async () => {
    await submit({ ...validRequest, phone: '+44 (0)20 7946 0958' })

    expect(sent[0].html).toContain('href="tel:+442079460958"')
  })

  it('decides what "today" is by Kraków time, not UTC', async () => {
    vi.setSystemTime(new Date('2027-01-10T23:30:00Z')) // 00:30 on the 11th in Kraków

    expect((await submit({ ...validRequest, date: '2027-01-10' })).status).toBe(400)
    expect((await submit({ ...validRequest, date: '2027-01-11' })).status).toBe(200)
  })

  it('pretends to accept a submission that filled the honeypot, without sending', async () => {
    const res = await submit({ ...validRequest, website: 'https://spam.example' })

    expect(res.status).toBe(200)
    expect(sent).toHaveLength(0)
  })

  it('allows 5 requests per visitor in 10 minutes, then asks them to wait', async () => {
    const ip = nextIp()
    for (let i = 0; i < 5; i++) expect((await submit(validRequest, ip)).status).toBe(200)

    const blocked = await submit(validRequest, ip)
    expect(blocked.status).toBe(429)
    expect((await blocked.json()).error).toContain('później')
    expect(sent).toHaveLength(5)

    expect((await submit(validRequest)).status).toBe(200) // someone else

    vi.setSystemTime(new Date('2027-01-10T12:10:01Z'))
    expect((await submit(validRequest, ip)).status).toBe(200)
  })

  it('cannot be tricked by a visitor sending their own X-Forwarded-For', async () => {
    // The reverse proxy appends the real address after whatever the client sent.
    const ip = nextIp()
    for (let i = 0; i < 5; i++) await submit(validRequest, `10.0.0.${i}, ${ip}`)

    expect((await submit(validRequest, `10.0.0.99, ${ip}`)).status).toBe(429)
  })

  it('does not count mistakes in the form towards the limit', async () => {
    const ip = nextIp()
    for (let i = 0; i < 6; i++) await submit({ ...validRequest, phone: '' }, ip)

    expect((await submit(validRequest, ip)).status).toBe(200)
  })

  it('alerts Telegram after responding, then silently sends the text that finds the email', async () => {
    const res = await submit(validRequest)
    expect(res.status).toBe(200)
    expect(telegram).toHaveLength(0)

    await finishBackground()

    // Exact messages, so no guest details can slip in.
    expect(telegram).toEqual([
      {
        chat_id: CHAT_ID,
        text: '🎮 Nowe zgłoszenie rezerwacji! Szczegóły znajdziesz w skrzynce e-mail.',
      },
      {
        chat_id: CHAT_ID,
        text: '<code>"BOOKING 2027-01-10 13:00:00"</code>',
        parse_mode: 'HTML',
        disable_notification: true,
      },
    ])
    expect(sent[0].subject).toContain('[BOOKING 2027-01-10 13:00:00]')
  })

  it('skips Telegram for spam, mistakes and rate-limited requests', async () => {
    const ip = nextIp()
    await submit({ ...validRequest, website: 'https://spam.example' }, ip)
    await submit({ ...validRequest, phone: '' }, ip)
    for (let i = 0; i < 6; i++) await submit(validRequest, ip)
    await finishBackground()

    expect(sent).toHaveLength(5)
    expect(telegram).toHaveLength(10)
  })

  it.each(['TELEGRAM_BOT_TOKEN', 'TELEGRAM_CHAT_ID'])(
    'still emails the request when %s is not set',
    async (name) => {
      vi.stubEnv(name, '')

      expect((await submit(validRequest)).status).toBe(200)
      await finishBackground()

      expect(sent).toHaveLength(1)
      expect(telegram).toHaveLength(0)
    },
  )

  describe('when something cannot be sent', () => {
    let logged: string

    beforeEach(() => {
      logged = ''
      const capture = (...args: unknown[]) => {
        logged += args.map((a) => (a instanceof Error ? a.stack : JSON.stringify(a))).join(' ')
      }
      vi.spyOn(console, 'error').mockImplementation(capture)
    })
    afterEach(() => vi.restoreAllMocks())

    it('tells the guest it failed and keeps their details out of the logs', async () => {
      resendResponse = () =>
        Response.json(
          {
            statusCode: 403,
            name: 'validation_error',
            message: 'The biforhouse.pl domain is not verified.',
          },
          { status: 403 },
        )

      const res = await submit(validRequest)

      expect(res.status).toBe(502)
      expect((await res.json()).error).toContain('Nie udało się wysłać')
      expect(logged).toContain('domain is not verified')
      expect(logged).not.toContain('Anna')
      expect(logged).not.toContain('600 700 800')

      await finishBackground()
      expect(telegram).toHaveLength(0)
    })

    it.each([
      [
        'refuses the message',
        () =>
          Response.json(
            { ok: false, error_code: 400, description: 'Bad Request: chat not found' },
            { status: 400 },
          ),
        'chat not found',
      ],
      [
        'cannot be reached',
        () => {
          throw new TypeError('fetch failed', {
            cause: new Error('getaddrinfo ENOTFOUND api.telegram.org'),
          })
        },
        'ENOTFOUND',
      ],
      [
        'has a malformed token',
        () => {
          throw new TypeError(`Failed to parse URL from https://api.telegram.org/bot${TOKEN}/`)
        },
        'Failed to parse URL',
      ],
    ])(
      'still succeeds when Telegram %s, logging why without the token or guest details',
      async (_case, response, reason) => {
        telegramResponse = response

        expect((await submit(validRequest)).status).toBe(200)
        await finishBackground()

        expect(sent).toHaveLength(1)
        expect(telegram).toHaveLength(1) // no code without its alert
        expect(logged).toContain(reason)
        expect(logged).not.toContain(TOKEN)
        expect(logged).not.toContain('Anna')
      },
    )

    it('still succeeds when only the second Telegram message fails', async () => {
      telegramResponse = () =>
        telegram.length === 1
          ? Response.json({ ok: true, result: { message_id: 1 } })
          : Response.json(
              { ok: false, error_code: 429, description: 'Too Many Requests: retry after 5' },
              { status: 429 },
            )

      expect((await submit(validRequest)).status).toBe(200)
      await finishBackground()

      expect(telegram).toHaveLength(2) // no retries
      expect(logged).toContain('Too Many Requests')
    })

    it('gives up on Telegram after 5 seconds', async () => {
      const timeout = vi
        .spyOn(AbortSignal, 'timeout')
        .mockReturnValue(
          AbortSignal.abort(
            new DOMException('The operation was aborted due to timeout', 'TimeoutError'),
          ),
        )

      expect((await submit(validRequest)).status).toBe(200)
      await finishBackground()

      expect(timeout).toHaveBeenCalledWith(5000)
      expect(telegram).toHaveLength(1)
      expect(logged).toContain('aborted due to timeout')
    })

    it('fails visibly when no recipient is configured', async () => {
      vi.stubEnv('BOOKING_EMAIL_TO', '')

      expect((await submit(validRequest)).status).toBe(502)
      expect(logged).toContain('BOOKING_EMAIL_TO')
      expect(sent).toHaveLength(0)
    })
  })
})
