'use client'

import Link from 'next/link'
import type { Cta } from '@/payload-types'
import { useBooking } from '@/components/BookingProvider'
import { cx } from './styles'

export type CtaItem = NonNullable<Cta>[number]

const VARIANTS: Record<string, string> = {
  lime: 'bg-neon-lime text-bg shadow-[0_0_28px_rgba(198,255,68,0.45)] hover:shadow-[0_0_42px_rgba(198,255,68,0.85)] hover:-translate-y-0.5',
  cyan: 'bg-neon-cyan text-bg shadow-[0_0_22px_rgba(52,231,255,0.4)] hover:shadow-[0_0_36px_rgba(52,231,255,0.75)] hover:-translate-y-0.5',
  outline:
    'bg-transparent text-neon-cyan border! border-neon-cyan/50 hover:bg-neon-cyan/10 hover:border-neon-cyan',
}

const SIZES = { default: 'px-6.5 py-5 text-xs', small: 'px-5.5 py-4 text-[11px]' } as const
export type CtaSize = keyof typeof SIZES

function hrefFor(cta: CtaItem): string {
  if (cta.type === 'reference' && cta.reference) {
    const ref = cta.reference
    const slug = typeof ref === 'object' && ref !== null ? ref.slug : undefined
    if (!slug) return '/'
    return slug === 'home' ? '/' : '/' + slug
  }
  return cta.url || '#'
}

export default function CtaButton({ cta, size = 'default' }: { cta: CtaItem; size?: CtaSize }) {
  const { setOpen } = useBooking()
  if (!cta?.label) return null

  const className = cx('btn-pixel', VARIANTS[cta.variant ?? 'lime'] ?? VARIANTS.lime, SIZES[size])

  if (cta.type === 'booking') {
    return (
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {cta.label}
      </button>
    )
  }

  const href = hrefFor(cta)
  const external = /^https?:\/\//.test(href)
  return (
    <Link
      href={href}
      className={className}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {cta.label}
    </Link>
  )
}

export function CtaRow({
  ctas,
  size,
  className,
}: {
  ctas?: Cta | null
  size?: CtaSize
  className?: string
}) {
  if (!ctas?.length) return null
  return (
    <div className={cx('flex flex-wrap gap-3.5 mt-8', className)}>
      {ctas.map((cta, i) => (
        <CtaButton key={cta.id || i} cta={cta} size={size} />
      ))}
    </div>
  )
}
