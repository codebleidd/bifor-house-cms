import type { HeroNeonBlock as Props } from '@/payload-types'
import { CtaRow } from '../shared/CtaButton'
import { anchor, CONTAINER, GUTTER, cx } from '../shared/styles'

export function HeroNeonBlock({
  badge,
  lineOne,
  lineTwo,
  subheading,
  ctas,
  effects,
  appearance,
}: Props) {
  const showGrid = effects?.showGrid ?? true
  const showOrbs = effects?.showOrbs ?? true
  const fullHeight = effects?.fullHeight ?? true

  return (
    <header
      id={anchor(appearance)}
      className={cx(
        GUTTER,
        'relative flex flex-col justify-center overflow-hidden pt-30 pb-20 md:pt-45',
        fullHeight && 'min-h-screen',
        appearance?.background === 'purpleWash' && 'bg-neon-purple/5',
        appearance?.background === 'cyanWash' && 'bg-neon-cyan/[0.04]',
      )}
    >
      {showOrbs && (
        <>
          <div className="absolute -top-[10%] -left-[5%] w-[46vw] h-[46vw] max-w-[620px] max-h-[620px] rounded-full blur-[20px] pointer-events-none animate-orb bg-[radial-gradient(circle,rgba(177,77,255,0.32),transparent_65%)]" />
          <div className="absolute bottom-[5%] -right-[8%] w-[42vw] h-[42vw] max-w-[560px] max-h-[560px] rounded-full blur-[20px] pointer-events-none animate-orb [animation-direction:reverse] [animation-duration:18s] bg-[radial-gradient(circle,rgba(52,231,255,0.28),transparent_65%)]" />
        </>
      )}
      {showGrid && (
        <div className="absolute inset-x-0 bottom-0 h-[52vh] pointer-events-none animate-grid-shift origin-bottom [transform:perspective(420px)_rotateX(68deg)] [background-size:80px_80px] [background-image:linear-gradient(transparent_0,rgba(52,231,255,0.26)_1px,rgba(52,231,255,0.26)_3px,transparent_4px),linear-gradient(90deg,rgba(177,77,255,0.28)_1px,transparent_1px)] [mask-image:linear-gradient(to_top,#000_10%,transparent_95%)]" />
      )}

      <div className={cx('relative z-1 w-full', CONTAINER)}>
        {badge && (
          <div className="inline-flex items-center gap-2.5 mb-6.5 rounded-full border border-neon-cyan/40 bg-neon-cyan/5 px-3.5 py-2.5 font-pixel text-[clamp(8px,1.2vw,11px)] tracking-[1px] text-neon-cyan">
            <span className="size-2 rounded-full bg-neon-lime shadow-[0_0_10px_#c6ff44] animate-glow-pulse" />
            {badge}
          </div>
        )}
        <h1 className="m-0 font-bold uppercase text-[clamp(3rem,13vw,9.5rem)] leading-[0.86] tracking-[-0.03em]">
          <span className="block text-ink drop-shadow-[0_0_40px_rgba(177,77,255,0.45)]">
            {lineOne}
          </span>
          {lineTwo && (
            <span className="block text-transparent [-webkit-text-stroke:2px_#c6ff44]">
              {lineTwo}
            </span>
          )}
        </h1>
        {subheading && (
          <p className="mt-7 max-w-[560px] text-[clamp(1.1rem,2.4vw,1.6rem)] leading-snug text-muted">
            {subheading}
          </p>
        )}
        <CtaRow ctas={ctas} className="mt-9.5" />
      </div>
    </header>
  )
}
