import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex flex-col leading-none', className)}
      aria-label="ADITYA INN — Home"
    >
      <span
        className={cn(
          'font-serif text-xl tracking-[0.28em] transition-colors sm:text-2xl',
          light ? 'text-ivory' : 'text-charcoal',
        )}
      >
        ADITYA
      </span>
      <span className="mt-1 flex items-center gap-2">
        <span className="h-px w-6 bg-gold transition-all group-hover:w-8" />
        <span
          className={cn(
            'text-[0.6rem] font-medium tracking-[0.5em] uppercase',
            light ? 'text-ivory/70' : 'text-muted-foreground',
          )}
        >
          Inn
        </span>
      </span>
    </Link>
  )
}

