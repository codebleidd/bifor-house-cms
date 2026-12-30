/** A guest's Booking Request (zgłoszenie) — see GLOSSARY.md. It reserves nothing. */
export type BookingRequest = {
  name: string
  phone: string
  email: string
  /** ISO calendar date, `YYYY-MM-DD`. */
  date: string
  /** `HH:MM`, or empty when the guest did not give one. */
  time: string
  people: number
  activity: string
  details: string
}

type ParseResult = { ok: true; data: BookingRequest } | { ok: false; error: string }

/** Hidden form field that people never see but bots tend to fill in. */
export const HONEYPOT_FIELD = 'website'
export const DETAILS_MAX_LENGTH = 1000
export const PEOPLE_MAX = 200

/** Kraków time now. The Swedish locale formats dates as ISO 8601. */
const formatVenueNow = (options?: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw', ...options }).format(new Date())

/** Today's date at the venue, as `YYYY-MM-DD`, wherever the code runs. */
export function venueToday(): string {
  return formatVenueNow()
}

/** Identifies a Booking Request by when it was sent, e.g. "BOOKING 2026-12-30 14:32:07". */
export function bookingRequestCode(): string {
  return `BOOKING ${formatVenueNow({ dateStyle: 'short', timeStyle: 'medium' })}`
}

const text = (value: unknown) =>
  typeof value === 'string' || typeof value === 'number' ? String(value).trim() : ''

/** Non-empty, reasonably short, and free of line breaks and other control characters. */
const isLine = (value: string) => /^\P{Cc}{1,100}$/u.test(value)

function isPhone(value: string) {
  const digits = value.replace(/\D/g, '').length
  return /^\(?\+?[\d\s()./-]+$/.test(value) && isLine(value) && digits >= 7 && digits <= 15
}

const isEmail = (value: string) =>
  value.length <= 254 && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(value)

function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

const isTime = (value: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value)

/** Validates untrusted form input. Errors are shown to the guest as they are. */
export function parseBookingRequest(body: unknown): ParseResult {
  const raw = (body ?? {}) as Record<string, unknown>
  const data: BookingRequest = {
    name: text(raw.name),
    phone: text(raw.phone),
    email: text(raw.email),
    date: text(raw.date),
    time: text(raw.time),
    people: Number(text(raw.people)),
    activity: text(raw.activity),
    details: text(raw.details).replace(/\r\n?/g, '\n'),
  }
  const fail = (error: string): ParseResult => ({ ok: false, error })

  if (!isLine(data.name)) return fail('Podaj imię i nazwisko (do 100 znaków).')
  if (!isPhone(data.phone)) return fail('Podaj poprawny numer telefonu.')
  if (data.email && !isEmail(data.email)) return fail('Podaj poprawny adres e-mail.')
  if (!isCalendarDate(data.date)) return fail('Podaj poprawną datę.')
  if (data.date < venueToday()) return fail('Ta data już minęła. Wybierz inną.')
  if (data.time && !isTime(data.time)) return fail('Podaj poprawną godzinę.')
  if (!Number.isInteger(data.people) || data.people < 1 || data.people > PEOPLE_MAX)
    return fail(`Podaj liczbę osób od 1 do ${PEOPLE_MAX}.`)
  if (!isLine(data.activity)) return fail('Wybierz atrakcję.')
  if (data.details.length > DETAILS_MAX_LENGTH)
    return fail(`Dodatkowe informacje mogą mieć do ${DETAILS_MAX_LENGTH} znaków.`)

  return { ok: true, data }
}
