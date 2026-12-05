import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverted = false,
  className,
}: {
  eyebrow: string
  title: string
  description?: string
  inverted?: boolean
  className?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-3', className)}>
      <p className="flex items-center gap-2 text-sm font-bold text-ink-magenta">
        <span className="cmyk-bar h-1.5 w-8 rounded-full" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          'text-3xl font-black text-balance md:text-4xl',
          inverted ? 'text-secondary-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'text-lg leading-relaxed text-pretty',
            inverted ? 'text-secondary-foreground/75' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
