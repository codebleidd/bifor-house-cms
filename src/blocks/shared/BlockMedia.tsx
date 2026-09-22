import Image from 'next/image'
import type { Media } from '@/payload-types'
import Placeholder, { type Aspect, ASPECT } from '@/components/Placeholder'
import { cx, type AccentKey } from './styles'

type Props = {
  image?: Media | number | string | null
  placeholderLabel?: string | null
  accentKey?: AccentKey
  aspect?: Aspect | string | null
}

/** Uploaded media if present, striped placeholder if not. */
export default function BlockMedia({
  image,
  placeholderLabel,
  accentKey = 'purple',
  aspect = '4/3',
}: Props) {
  const media = typeof image === 'object' && image !== null ? image : null
  if (!media?.url) {
    return (
      <Placeholder label={placeholderLabel || 'ZDJĘCIE'} accentKey={accentKey} aspect={aspect} />
    )
  }
  const aspectClass = ASPECT[(aspect as Aspect) || '4/3'] ?? ASPECT['4/3']
  return (
    <div
      className={cx('relative rounded-[18px] overflow-hidden border border-white/10', aspectClass)}
    >
      <Image
        src={media.url}
        alt={media.alt || ''}
        fill
        sizes="(max-width: 860px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  )
}
