import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <a href="/" className={cn('flex items-center gap-2.5', className)} aria-label="چاپ‌نگار - صفحه اصلی">
      <span className="grid size-9 grid-cols-2 gap-0.5 rounded-lg bg-card p-1.5 shadow-sm ring-1 ring-border" aria-hidden="true">
        <span className="rounded-full bg-primary" />
        <span className="rounded-full bg-ink-magenta" />
        <span className="rounded-full bg-ink-yellow" />
        <span className="rounded-full bg-foreground" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className={cn('text-lg font-extrabold', inverted ? 'text-secondary-foreground' : 'text-foreground')}>
          چاپ‌نگار
        </span>
        <span className={cn('text-xs', inverted ? 'text-secondary-foreground/70' : 'text-muted-foreground')}>
          چاپ افست و تبلیغات
        </span>
      </span>
    </a>
  )
}
