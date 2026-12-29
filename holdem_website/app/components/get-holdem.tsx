import Link from 'next/link'
import { cn } from '@/lib/utils'
import { OSS_SECTION_PATH, STORE_PRICE, STORE_TRIAL } from '@/lib/constants'
import { StoreBadge } from './store-badge'

// The one call to action used across the site: the Store badge first, the
// open-source build as a quiet text link under it.
export function GetHoldem({
  align = 'center',
  badgeHeight = 52,
  className,
}: {
  align?: 'center' | 'start'
  badgeHeight?: number
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      <StoreBadge height={badgeHeight} />
      <p className="text-ink-subtle text-xs">
        {/* The price comes first: with only "free trial" here, two AI
            answers described the Store version as free. */}
        {STORE_PRICE} one-time purchase · {STORE_TRIAL} · Windows 10 and 11
      </p>
      <Link
        href={OSS_SECTION_PATH}
        className="text-ink-subtle hover:text-ink text-xs underline decoration-current/30 underline-offset-4 transition-colors"
      >
        Or get the free open-source version, without edge peek
      </Link>
    </div>
  )
}
