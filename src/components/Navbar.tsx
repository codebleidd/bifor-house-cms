'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import * as NavigationMenu from '@radix-ui/react-navigation-menu'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import type { Navigation } from '@/payload-types'
import { useBooking } from './BookingProvider'
import { cx } from '@/blocks/shared/styles'
import Logo from './Logo'

const FALLBACK_ITEMS = [
  { label: 'Start', href: '/' },
  { label: 'Cennik', href: '/cennik' },
  { label: 'O nas', href: '/o-nas' },
  { label: 'Lista gier', href: '/lista-gier' },
]

type NavItem = NonNullable<Navigation['items']>[number]

const hrefFor = (page: NavItem['page']) => {
  const slug = typeof page === 'object' && page !== null ? page.slug : undefined
  if (!slug || slug === 'home') return '/'
  return '/' + slug
}

function Wordmark({ brandName }: { brandName: string }) {
  return (
    <Link href="/" className="flex items-center gap-3 no-underline hover:text-ink">
      <Logo label={null} className="size-14 shrink-0 text-ink drop-shadow-[0_0_10px_rgba(177,77,255,0.6)]" />
      <span className="text-lg font-bold tracking-[1px] text-ink">{brandName}</span>
    </Link>
  )
}

export default function Navbar({
  navigation,
  brandName = 'BIFOR HOUSE',
}: {
  navigation?: Navigation | null
  brandName?: string | null
}) {
  const pathname = usePathname()
  const { setOpen } = useBooking()
  const [menuOpen, setMenuOpen] = useState(false)

  const items = navigation?.items?.length
    ? navigation.items.map((i) => ({ label: i.label, href: hrefFor(i.page) }))
    : FALLBACK_ITEMS
  const ctaLabel = navigation?.ctaLabel || 'ZAREZERWUJ'

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-white/[0.07] bg-bg/72 px-4 py-2.5 backdrop-blur-[14px] sm:px-8 lg:px-12">
      <Wordmark brandName={brandName || 'BIFOR HOUSE'} />

      <NavigationMenu.Root className="hidden nav:block">
        <NavigationMenu.List className="m-0 flex list-none items-center gap-3.5 p-0 lg:gap-8.5">
          {items.map((item) => (
            <NavigationMenu.Item key={item.href + item.label}>
              <NavigationMenu.Link asChild active={pathname === item.href}>
                <Link
                  href={item.href}
                  className={cx(
                    'px-0.5 py-1.5 text-[15px] font-medium tracking-[0.3px] no-underline transition-colors hover:text-neon-cyan',
                    pathname === item.href ? 'text-neon-cyan' : 'text-muted',
                  )}
                >
                  {item.label}
                </Link>
              </NavigationMenu.Link>
            </NavigationMenu.Item>
          ))}
          <NavigationMenu.Item>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="btn-pixel bg-neon-lime px-4.5 py-3.5 text-[10px] text-bg shadow-[0_0_22px_rgba(198,255,68,0.45)] hover:-translate-y-px hover:shadow-[0_0_34px_rgba(198,255,68,0.8)]"
            >
              {ctaLabel}
            </button>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>

      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Menu"
            className="grid size-11 cursor-pointer place-content-center gap-[5px] border-0 bg-transparent nav:hidden"
          >
            <span className="block h-0.5 w-6.5 bg-neon-cyan" />
            <span className="block h-0.5 w-6.5 bg-neon-purple" />
            <span className="block h-0.5 w-6.5 bg-neon-lime" />
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-55 bg-bg/60" />
          <Dialog.Content className="fixed inset-0 z-56 flex flex-col bg-bg/97 px-5 pt-22.5 pb-10 backdrop-blur-lg sm:px-10">
            <VisuallyHidden asChild>
              <Dialog.Title>Menu nawigacji</Dialog.Title>
            </VisuallyHidden>
            <Dialog.Close
              aria-label="Zamknij"
              className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center border-0 bg-transparent text-4xl leading-none text-muted"
            >
              ×
            </Dialog.Close>
            {items.map((item) => (
              <Dialog.Close asChild key={item.href + item.label}>
                <Link
                  href={item.href}
                  className="border-b border-white/10 py-5 text-3xl font-bold text-ink no-underline hover:text-neon-cyan"
                >
                  {item.label}
                </Link>
              </Dialog.Close>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                setOpen(true)
              }}
              className="btn-pixel mt-8 bg-neon-lime p-5 text-[13px] text-bg shadow-[0_0_28px_rgba(198,255,68,0.5)]"
            >
              {ctaLabel}
            </button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </nav>
  )
}
