import Link from 'next/link'
import React from 'react'

import { CONTAINER, GUTTER, PAGE_HEADING, cx } from '@/blocks/shared/styles'

export default function NotFound() {
  return (
    <section className={cx(GUTTER, 'pt-40 pb-28 md:pt-52 md:pb-40')}>
      <div className={cx(CONTAINER, 'max-w-[720px]')}>
        <p className="kicker mb-5 text-neon-cyan">{'// BŁĄD 404'}</p>
        <h1 className={cx(PAGE_HEADING, 'text-ink')}>Ta strona zniknęła z planszy</h1>
        <p className="max-w-[560px] text-lg leading-relaxed text-muted">
          Nie znaleźliśmy strony, której szukasz. Może zmienił się adres, a może gra jeszcze się nie
          zaczęła.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="btn-pixel inline-block bg-neon-lime px-6.5 py-5 text-xs text-bg shadow-[0_0_28px_rgba(198,255,68,0.45)] hover:-translate-y-0.5 hover:shadow-[0_0_42px_rgba(198,255,68,0.85)]"
          >
            WRÓĆ NA START
          </Link>
        </div>
      </div>
    </section>
  )
}
