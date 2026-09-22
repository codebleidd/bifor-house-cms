'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

const DEFAULT_ACTIVITIES = [
  'Konsole PS5',
  'Simracing',
  'Dart',
  'Planszówki',
  'Impreza okolicznościowa',
]

type BookingContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  openBooking: () => void
  activities: string[]
}

const BookingContext = createContext<BookingContextValue>({
  open: false,
  setOpen: () => {},
  openBooking: () => {},
  activities: DEFAULT_ACTIVITIES,
})

export const useBooking = () => useContext(BookingContext)

export default function BookingProvider({
  children,
  activities,
}: {
  children: ReactNode
  activities?: string[] | null
}) {
  const [open, setOpen] = useState(false)
  const list = activities?.length ? activities : DEFAULT_ACTIVITIES
  return (
    <BookingContext.Provider
      value={{ open, setOpen, openBooking: () => setOpen(true), activities: list }}
    >
      {children}
    </BookingContext.Provider>
  )
}
