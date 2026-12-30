import Link from 'next/link'
import type { Footer as FooterGlobal, SiteSetting } from '@/payload-types'
import { pagePath } from '@/utilities/pagePath'
import Logo from './Logo'

const HEAD = 'mb-4 font-pixel text-[9px] tracking-[1px] text-faint'

export default function Footer({
  footer,
  settings,
}: {
  footer?: FooterGlobal | null
  settings?: SiteSetting | null
}) {
  const hours = footer?.hours ?? []
  const socials = footer?.socials ?? []
  const privacyHref = pagePath(settings?.privacyPolicy)

  return (
    <footer className="border-t border-white/10 bg-neon-purple/[0.04] px-4 pt-12 pb-10 sm:px-8 md:pt-20 lg:px-18">
      <div className="mx-auto grid max-w-[1280px] gap-10 grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        <div>
          <div className="mb-4.5 flex items-center gap-3">
            <Logo label={null} className="size-11 shrink-0 text-ink" />
            <span className="text-lg font-bold tracking-[1px]">
              {settings?.brandName || 'BIFOR HOUSE'}
            </span>
          </div>
          {footer?.blurb && (
            <p className="max-w-[300px] leading-relaxed text-muted-2">{footer.blurb}</p>
          )}
        </div>

        {(settings?.addressLine || settings?.city) && (
          <div>
            <div className={HEAD}>ADRES</div>
            <p className="leading-loose text-muted">
              {settings?.addressLine}
              <br />
              {settings?.city}
              {settings?.entrance && (
                <>
                  <br />
                  <span className="text-muted-2">{settings.entrance}</span>
                </>
              )}
            </p>
          </div>
        )}

        {hours.length > 0 && (
          <div>
            <div className={HEAD}>GODZINY</div>
            <p className="leading-loose text-muted">
              {hours.map((h, i) => (
                <span key={h.id || i}>
                  {h.days} · {h.hours}
                  <br />
                </span>
              ))}
            </p>
          </div>
        )}

        {socials.length > 0 && (
          <div>
            <div className={HEAD}>SOCIAL</div>
            <div className="flex flex-col gap-3">
              {socials.map((s, i) => (
                <Link
                  key={s.id || i}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-muted no-underline hover:text-neon-cyan"
                >
                  {s.label} ↗
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mx-auto mt-10 flex max-w-[1280px] flex-wrap items-center justify-between gap-3 border-t border-white/6 pt-6 text-[0.85rem] text-faint">
        <span>{footer?.legal || '© Bifor House'}</span>
        {privacyHref && (
          <Link
            href={privacyHref}
            className="flex min-h-11 items-center text-muted-2 underline hover:text-neon-cyan"
          >
            Polityka prywatności
          </Link>
        )}
        {footer?.footnote && <span className="font-pixel text-[8px]">{footer.footnote}</span>}
      </div>
    </footer>
  )
}
