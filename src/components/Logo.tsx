/**
 * Bifor House logo, painted with `currentColor` through a CSS mask of
 * `/public/logo.svg` (see `.logo-mask` in globals.css / custom.scss).
 * Size and colour are set by the caller via className.
 */
export default function Logo({
  className = '',
  label = 'Bifor House',
}: {
  className?: string
  label?: string | null
}) {
  return (
    <span
      role="img"
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
      className={`logo-mask ${className}`.trim()}
    />
  )
}
