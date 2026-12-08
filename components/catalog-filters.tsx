'use client'

import { useEffect, useState } from 'react'
import { Clock, FileText, Layers } from 'lucide-react'
import { catalogCategories, catalogItems, type CatalogCategory } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function CatalogFilters() {
  const [active, setActive] = useState<CatalogCategory | 'all'>('all')

  useEffect(() => {
    if (window.matchMedia('(max-width: 639px)').matches) {
      setActive('promo')
    }
  }, [])

  const items = active === 'all' ? catalogItems : catalogItems.filter((i) => i.category === active)

  return (
    <>
      <div role="group" aria-label="دسته‌بندی کاتالوگ" className="flex gap-2 overflow-x-auto pb-1">
        {catalogCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={active === cat.id}
            aria-controls="catalog-grid"
            onClick={() => setActive(cat.id)}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors',
              active === cat.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground ring-1 ring-border hover:text-foreground',
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <ul id="catalog-grid" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item.name}
            className="flex flex-col gap-3 rounded-xl bg-card p-5 ring-1 ring-border transition-colors hover:ring-primary"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-foreground">{item.name}</h3>
              <span className="rounded-md bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground">
                {catalogCategories.find((c) => c.id === item.category)?.label}
              </span>
            </div>
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Layers className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <dt className="sr-only">جنس کاغذ</dt>
                <dd>{item.paper}</dd>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="size-4 shrink-0 text-ink-magenta" aria-hidden="true" />
                <dt className="sr-only">زمان تحویل</dt>
                <dd>تحویل {item.delivery} کاری</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  )
}
