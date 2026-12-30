import type { BookingRequest } from './bookingRequest'

const formatDate = (iso: string) => iso.split('-').reverse().join('.')

const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => HTML_ENTITIES[char])

/** Builds the notification staff receive for a Booking Request. The code makes it searchable. */
export function bookingRequestEmail(request: BookingRequest, code: string) {
  const date = formatDate(request.date)
  // In "+44 (0)20…" the (0) is only dialled inside the country.
  const phone = request.phone.includes('+') ? request.phone.replace('(0)', '') : request.phone
  const tel = phone.replace(/[^\d+]/g, '')

  const fields: { label: string; value: string; href?: string }[] = [
    { label: 'Imię i nazwisko', value: request.name },
    { label: 'Telefon', value: request.phone, href: `tel:${tel}` },
    { label: 'E-mail', value: request.email },
    { label: 'Data', value: date },
    { label: 'Godzina', value: request.time },
    { label: 'Liczba osób', value: String(request.people) },
    { label: 'Atrakcja', value: request.activity },
    { label: 'Dodatkowe informacje', value: request.details },
  ]
  const rows = fields.map((field) => ({ ...field, value: field.value || 'nie podano' }))

  const htmlRows = rows
    .map(({ label, value, href }) => {
      const safe = escapeHtml(value).replace(/\n/g, '<br>')
      const content = href ? `<a href="${href}">${safe}</a>` : safe
      return `<p><strong>${label}:</strong><br>${content}</p>`
    })
    .join('')

  return {
    subject: `[${code}] Zgłoszenie: ${request.activity}, ${date} — ${request.name}`,
    text: rows.map(({ label, value }) => `${label}: ${value}`).join('\n'),
    html: `<h1>Nowe zgłoszenie</h1>${htmlRows}`,
  }
}
