import { cn } from '@/lib/utils'
import Image from 'next/image'

export function Logo({
  className,
  inverted = false,
  imageSrc,
}: {
  className?: string
  inverted?: boolean
  imageSrc?: string
}) {
  return (
    <a href="/" className={cn('flex items-center gap-2.5', className)} aria-label="چاپ آتیه - صفحه اصلی">
      {imageSrc ? (
        <span className="relative size-14  shrink-0 overflow-hidden rounded-lg" aria-hidden="true">
          <Image
            src={imageSrc}
            alt=""
            width={1786}
            height={2526}
            className="absolute left-1/2 top-1/2 w-[60px] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </span>
      ) : (
        <span className="grid size-9 grid-cols-2 gap-0.5 rounded-lg bg-card p-1.5 shadow-sm ring-1 ring-border" aria-hidden="true">
          <span className="rounded-full bg-primary" />
          <span className="rounded-full bg-ink-magenta" />
          <span className="rounded-full bg-ink-yellow" />
          <span className="rounded-full bg-foreground" />
        </span>
      )}
      <span className="flex flex-col leading-tight">
        <span className={cn('text-lg font-extrabold', inverted ? 'text-secondary-foreground' : 'text-foreground')}>
          چاپ آتیه
        </span>
        <span className={cn('text-xs', inverted ? 'text-secondary-foreground/70' : 'text-muted-foreground')}>
          چاپ افست و تبلیغات
        </span>
      </span>
    </a>
  )
}
