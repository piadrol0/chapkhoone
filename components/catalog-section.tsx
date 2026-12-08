import { FileText } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { CatalogFilters } from '@/components/catalog-filters'
import { ResponsiveImage } from '@/components/responsive-image'

export function CatalogSection() {
  return (
    <section id="catalog" className="scroll-mt-20 py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="کاتالوگ"
            title="کاتالوگ کامل محصولات و خدمات"
            description="مشخصات کاغذ و زمان تقریبی تحویل هر محصول را ببینید و نسخه کامل کاتالوگ را دریافت کنید."
          />
          <div className="flex items-center gap-4 rounded-2xl bg-secondary p-4 text-secondary-foreground">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
              <ResponsiveImage
                src="/images/calendar.webp"
                alt=""
                fill
                sizes="80px"
                sourceWidths={[160, 320]}
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-bold">نسخه کامل کاتالوگ ۱۴۰۵</p>
              <a
                href="/#contact"
                className="flex w-fit items-center gap-2 rounded-full bg-ink-yellow px-4 py-2 text-sm font-bold text-foreground transition-opacity hover:opacity-90"
              >
                <FileText className="size-4" aria-hidden="true" />
                درخواست کاتالوگ PDF
              </a>
            </div>
          </div>
        </div>

        <CatalogFilters />
      </div>
    </section>
  )
}
