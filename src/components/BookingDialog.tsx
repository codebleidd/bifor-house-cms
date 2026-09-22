'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import * as Select from '@radix-ui/react-select'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { useBooking } from './BookingProvider'

const FIELD =
  'w-full rounded-[10px] border border-white/15 bg-white/[0.04] px-3.5 py-3.5 font-display text-base text-ink scheme-dark placeholder:text-faint focus:border-neon-cyan/60 focus:outline-none'
const LABEL = 'flex flex-col gap-1.5 text-[0.85rem] text-muted-2'

type FormState = { name: string; date: string; people: string; activity: string }
type Status = 'idle' | 'pending' | 'done' | 'error'

export default function BookingDialog() {
  const { open, setOpen, activities } = useBooking()
  const [form, setForm] = useState<FormState>({
    name: '',
    date: '',
    people: '2',
    activity: activities[0] ?? '',
  })
  const [status, setStatus] = useState<Status>('idle')

  const update = (k: keyof FormState) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  function handleOpenChange(next: boolean) {
    setOpen(next)
    if (!next) setStatus('idle')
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
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-80 bg-bg/82 backdrop-blur-[10px]" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-81 w-[calc(100%-40px)] max-w-[460px] -translate-1/2 rounded-[20px] border border-neon-purple/40 bg-linear-160 from-surface to-bg-1 p-7 shadow-[0_0_60px_rgba(177,77,255,0.3)] sm:p-11">
          <Dialog.Close
            aria-label="Zamknij"
            className="absolute top-4.5 right-4.5 grid size-11 cursor-pointer place-items-center rounded-lg border border-white/15 bg-transparent text-lg leading-none text-muted hover:border-white/30 hover:text-ink"
          >
            ×
          </Dialog.Close>

          {status !== 'done' ? (
            <>
              <div className="kicker mb-4 text-neon-lime">► REZERWACJA</div>
              <Dialog.Title className="mb-6.5 text-[1.8rem] font-bold tracking-tight">
                Zaklep swój stół
              </Dialog.Title>
              <VisuallyHidden asChild>
                <Dialog.Description>Formularz rezerwacji w Bifor House.</Dialog.Description>
              </VisuallyHidden>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className={LABEL}>
                  Imię i nazwisko
                  <input
                    value={form.name}
                    onChange={update('name')}
                    required
                    placeholder="Jan Kowalski"
                    className={FIELD}
                  />
                </label>
                <div className="flex flex-wrap gap-3.5">
                  <label className={LABEL + ' min-w-[130px] flex-1'}>
                    Data
                    <input
                      type="date"
                      value={form.date}
                      onChange={update('date')}
                      required
                      className={FIELD}
                    />
                  </label>
                  <label className={LABEL + ' min-w-[110px] flex-1'}>
                    Osoby
                    <input
                      type="number"
                      min="1"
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

                {status === 'error' && (
                  <p role="alert" className="text-[0.9rem] text-neon-cyan">
                    Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub zadzwoń do nas.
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
              <Dialog.Title className="mb-3 text-[1.7rem] font-bold">Gotowe!</Dialog.Title>
              <p className="mb-6 leading-relaxed text-muted">
                Dzięki, {form.name || 'graczu'}! Odezwiemy się, żeby potwierdzić Twoją rezerwację.
                Do zobaczenia w Bifor House!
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
