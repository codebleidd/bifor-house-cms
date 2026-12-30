const TIMEOUT_MS = 5000

type Message = {
  text: string
  parse_mode?: 'HTML'
  disable_notification?: boolean
}

async function sendMessage(token: string, chatId: string, message: Message) {
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, ...message }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`)
}

/**
 * Tells staff on Telegram that a Booking Request was emailed, then sends the text that finds
 * the email in Gmail. The quotes make Gmail search for the exact phrase. Never throws: the
 * request has already reached staff by email.
 */
export async function sendTelegramAlert(code: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) return

  try {
    await sendMessage(token, chatId, {
      text: '🎮 Nowe zgłoszenie rezerwacji! Szczegóły znajdziesz w skrzynce e-mail.',
    })
    await sendMessage(token, chatId, {
      text: `<code>"${code}"</code>`,
      parse_mode: 'HTML',
      disable_notification: true,
    })
  } catch (err) {
    // Network errors keep the actual reason in `cause`. Never log the token: it is part of the
    // URL, which errors can quote.
    const reason = err instanceof Error && err.cause ? `${err} (${err.cause})` : String(err)
    console.error('[booking] Telegram alert failed:', reason.replaceAll(token, '<token>'))
  }
}
