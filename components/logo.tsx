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
      aria-label="THE GRAND AURELIA — Home"
    >
      <span className="flex items-center gap-2">
        <span className="h-px w-5 bg-gold transition-all duration-300 group-hover:w-7" />
        <span
          className={cn(
            'text-[0.58rem] font-medium tracking-[0.42em] uppercase transition-colors',
            light ? 'text-gold-soft' : 'text-gold',
          )}
        >
          The Grand
        </span>
      </span>
      <span
        className={cn(
          'mt-0.5 font-serif text-xl tracking-[0.24em] transition-colors sm:text-2xl',
          light ? 'text-ivory' : 'text-charcoal',
        )}
      >
        AURELIA
      </span>
    </Link>
  )
}

