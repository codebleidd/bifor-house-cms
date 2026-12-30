'use client'

import { useState } from 'react'
import { cx } from '@/blocks/shared/styles'

/** Google Maps embed that contacts Google only after the visitor asks for the map. */
export default function MapFrame({
  src,
  title,
  dark,
}: {
  src: string
  title: string
  dark: boolean
}) {
  const [shown, setShown] = useState(false)

  if (shown) {
    return (
      <iframe
        // The button that had focus is gone, so move focus to what replaced it.
        ref={(frame) => frame?.focus()}
        title={title}
        src={src}
        className={cx(
          'size-full border-0',
          dark && '[filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)_contrast(0.9)]',
        )}
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }

  return (
    <div className="flex size-full flex-col items-center justify-center gap-5 bg-surface p-6 text-center">
      <button
        type="button"
        onClick={() => setShown(true)}
        className="btn-pixel min-h-11 border! border-neon-cyan/50 bg-transparent px-5.5 py-4 text-neon-cyan hover:bg-neon-cyan/10"
      >
        Pokaż mapę
      </button>
      <p className="max-w-[320px] text-[0.85rem] leading-relaxed text-muted-2">
        Mapa wczyta się z serwerów Google, które otrzymają m.in. Twój adres IP i mogą zapisać pliki
        cookie.
      </p>
    </div>
  )
}
