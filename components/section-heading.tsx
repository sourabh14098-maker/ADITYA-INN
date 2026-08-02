import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  align?: 'center' | 'left'
  light?: boolean
  className?: string
}) {
  return (
    <Reveal
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'flex items-center gap-2 text-xs font-medium tracking-[0.35em] uppercase',
            align === 'center' && 'justify-center',
            light ? 'text-gold-soft' : 'text-gold',
          )}
        >
          <span className="h-px w-6 bg-gold" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'mt-4 font-serif text-3xl leading-tight text-balance sm:text-4xl md:text-[2.75rem]',
          light ? 'text-ivory' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed text-pretty',
            light ? 'text-ivory/75' : 'text-muted-foreground',
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
