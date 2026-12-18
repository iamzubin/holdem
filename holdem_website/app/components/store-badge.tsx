import { cn } from '@/lib/utils'
import { STORE_URL } from '@/lib/constants'

// Microsoft's official "Get it from Microsoft" badge. Their brand guidelines
// ask for the unmodified artwork, so it is loaded from get.microsoft.com
// rather than redrawn. Use the light badge on dark backgrounds.
export function StoreBadge({
  className,
  height = 48,
  theme = 'dark',
}: {
  className?: string
  height?: number
  theme?: 'dark' | 'light'
}) {
  return (
    <a
      href={STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex rounded-lg transition duration-150 ease-out hover:opacity-90 active:scale-[0.97]',
        className,
      )}
    >
      <img
        src={`https://get.microsoft.com/images/en-us%20${theme}.svg`}
        alt="Get it from Microsoft"
        width={Math.round(height * 2.88)}
        height={height}
        style={{ height, width: 'auto' }}
      />
    </a>
  )
}
