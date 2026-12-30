'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import * as Select from '@radix-ui/react-select'
import {
  DETAILS_MAX_LENGTH,
  HONEYPOT_FIELD,
  PEOPLE_MAX,
  venueToday,
} from '@/modules/booking/bookingRequest'
import { useBooking } from './BookingProvider'

const FIELD =
  'w-full rounded-[10px] border border-white/15 bg-white/[0.04] px-3.5 py-3.5 font-display text-base text-ink scheme-dark placeholder:text-faint focus:border-neon-cyan/60 focus:ring-2 focus:ring-neon-cyan/50 focus:outline-none'
const LABEL = 'flex flex-col gap-1.5 text-[0.85rem] text-muted-2'

type FormState = {
  name: string
  phone: string
  email: string
  date: string
  time: string
  people: string
  activity: string
  details: string
  [HONEYPOT_FIELD]: string
}
type Status = 'idle' | 'pending' | 'done' | 'error'

const SEND_ERROR = 'Nie udało się wysłać zgłoszenia. Spróbuj ponownie za chwilę.'

const emptyForm = (activity: string): FormState => ({
  name: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  people: '2',
  activity,
  details: '',
  [HONEYPOT_FIELD]: '',
})

export default function BookingDialog({
  dataController,
  privacyHref,
}: {
  dataController?: string | null
  privacyHref?: string
}) {
  const { open, setOpen, activities } = useBooking()
  const [form, setForm] = useState<FormState>(() => emptyForm(activities[0] ?? ''))
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState(SEND_ERROR)

  const update = (k: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (next) return
    if (status === 'done') setForm(emptyForm(activities[0] ?? ''))
    setStatus('idle')
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('pending')
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('done')
        window.umami?.track('booking-request-sent')
        return
      }
      const body = (await res.json().catch(() => null)) as { error?: string } | null
      setError(body?.error || SEND_ERROR)
      setStatus('error')
    } catch {
      setError(SEND_ERROR)
      setStatus('error')
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-80 bg-bg/82 backdrop-blur-[10px]" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-81 max-h-[calc(100dvh-32px)] w-[calc(100%-40px)] max-w-[460px] overflow-y-auto -translate-1/2 rounded-[20px] border border-neon-purple/40 bg-linear-160 from-surface to-bg-1 p-7 shadow-[0_0_60px_rgba(177,77,255,0.3)] sm:p-11">
          <Dialog.Close
            aria-label="Zamknij"
            className="absolute top-4.5 right-4.5 grid size-11 cursor-pointer place-items-center rounded-lg border border-white/15 bg-transparent text-lg leading-none text-muted hover:border-white/30 hover:text-ink"
          >
            ×
          </Dialog.Close>

          {status !== 'done' ? (
            <>
              <div className="kicker mb-4 text-neon-lime">► ZGŁOSZENIE</div>
              <Dialog.Title className="mb-3 text-[1.8rem] font-bold tracking-tight">
                Wyślij zgłoszenie
              </Dialog.Title>
              <Dialog.Description className="mb-6 text-[0.95rem] leading-relaxed text-muted-2">
                Napisz, kiedy chcesz wpaść. Skontaktujemy się z Tobą, żeby ustalić szczegóły.
              </Dialog.Description>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className={LABEL}>
                  Imię i nazwisko
                  <input
                    value={form.name}
                    onChange={update('name')}
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Jan Kowalski"
                    className={FIELD}
                  />
                </label>
                <label className={LABEL}>
                  Telefon
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={update('phone')}
                    required
                    maxLength={100}
                    placeholder="600 700 800"
                    className={FIELD}
                  />
                </label>
                <label className={LABEL}>
                  E-mail (opcjonalnie)
                  <input
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update('email')}
                    maxLength={254}
                    placeholder="jan@example.com"
                    className={FIELD}
                  />
                </label>
                <div className="flex flex-wrap gap-3.5">
                  <label className={LABEL + ' min-w-[150px] flex-1'}>
                    Data
                    <input
                      type="date"
                      value={form.date}
                      onChange={update('date')}
                      min={venueToday()}
                      required
                      className={FIELD}
                    />
                  </label>
                  <label className={LABEL + ' min-w-[150px] flex-1'}>
                    Godzina (opcjonalnie)
                    <input
                      type="time"
                      value={form.time}
                      onChange={update('time')}
                      className={FIELD}
                    />
                  </label>
                  <label className={LABEL + ' min-w-[110px] flex-1'}>
                    Osoby
                    <input
                      type="number"
                      min="1"
                      max={PEOPLE_MAX}
                      required
                      value={form.people}
                      onChange={update('people')}
                      className={FIELD}
                    />
                  </label>
                </div>

                <div className={LABEL}>
                  Atrakcja
                  <Select.Root
                    value={form.activity}
                    onValueChange={(v) => setForm((f) => ({ ...f, activity: v }))}
                  >
                    <Select.Trigger
                      aria-label="Atrakcja"
                      className={FIELD + ' flex cursor-pointer items-center justify-between gap-2'}
                    >
                      <Select.Value />
                      <Select.Icon className="text-neon-cyan">▾</Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.Content
                        position="popper"
                        sideOffset={6}
                        className="z-90 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border border-white/15 bg-surface shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
                      >
                        <Select.Viewport className="p-1.5">
                          {activities.map((opt) => (
                            <Select.Item
                              key={opt}
                              value={opt}
                              className="cursor-pointer rounded-lg px-3 py-2.5 font-display text-[0.98rem] text-ink outline-none select-none data-highlighted:bg-neon-purple/20 data-highlighted:text-neon-cyan"
                            >
                              <Select.ItemText>{opt}</Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.Viewport>
                      </Select.Content>
                    </Select.Portal>
                  </Select.Root>
                </div>

                <label className={LABEL}>
                  Dodatkowe informacje (opcjonalnie)
                  <textarea
                    value={form.details}
                    onChange={update('details')}
                    rows={3}
                    maxLength={DETAILS_MAX_LENGTH}
                    placeholder="Np. urodziny, w co chcecie zagrać, pytania do nas"
                    className={FIELD + ' resize-y'}
                  />
                </label>

                {/* Honeypot: hidden from people and assistive tech, tempting for bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
                  <input
                    type="text"
                    name={HONEYPOT_FIELD}
                    tabIndex={-1}
                    autoComplete="off"
                    value={form[HONEYPOT_FIELD]}
                    onChange={update(HONEYPOT_FIELD)}
                  />
                </div>

                <p className="text-[0.85rem] leading-relaxed text-muted-2">
                  {dataController && <>Administratorem Twoich danych jest {dataController}. </>}
                  Użyjemy {dataController ? 'ich' : 'Twoich danych'}, aby odpowiedzieć na
                  zgłoszenie.
                  {privacyHref && (
                    <>
                      {' '}
                      Szczegóły w{' '}
                      <a
                        href={privacyHref}
                        target="_blank"
                        rel="noopener"
                        className="py-3.5 underline"
                      >
                        Polityce prywatności
                      </a>
                      .
                    </>
                  )}
                </p>

                {status === 'error' && (
                  <p role="alert" className="text-[0.9rem] text-neon-cyan">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'pending'}
                  className="btn-pixel mt-2 bg-neon-lime p-4.5 text-bg shadow-[0_0_24px_rgba(198,255,68,0.45)] hover:shadow-[0_0_38px_rgba(198,255,68,0.8)] disabled:cursor-wait disabled:opacity-60"
                >
                  {status === 'pending' ? 'WYSYŁANIE…' : 'WYŚLIJ ZGŁOSZENIE'}
                </button>
              </form>
            </>
          ) : (
            <div className="py-5 text-center">
              <div className="mb-5 font-pixel text-3xl text-neon-lime drop-shadow-[0_0_24px_rgba(198,255,68,0.6)]">
                ✓
              </div>
              <Dialog.Title className="mb-3 text-[1.7rem] font-bold">Wysłane!</Dialog.Title>
              <p className="mb-6 leading-relaxed text-muted">
                Dzięki, {form.name || 'graczu'}! Otrzymaliśmy Twoje zgłoszenie. To jeszcze nie jest
                potwierdzona rezerwacja. Skontaktujemy się z Tobą, żeby ustalić szczegóły.
              </p>
              <Dialog.Close className="btn-pixel border! border-neon-cyan/50 bg-transparent px-5.5 py-3.5 text-neon-cyan hover:bg-neon-cyan/10">
                ZAMKNIJ
              </Dialog.Close>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
