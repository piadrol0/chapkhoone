import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { featuredProducts } from '@/lib/site-data'
import { SectionHeading } from '@/components/section-heading'
import { ResponsiveImage } from '@/components/responsive-image'
import SpotlightCard from '@/components/react-bits/spotlight-card'

export function ProductsSection({ hideOnMobile = false }: { hideOnMobile?: boolean }) {
  return (
    <section
      id="products"
      className={`scroll-mt-20 bg-card py-20${hideOnMobile ? ' hidden lg:block' : ''}`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 lg:px-8">
        <SectionHeading
          eyebrow="محصولات"
          title="پرفروش‌ترین محصولات چاپی"
          description="محبوب‌ترین سفارش‌های مشتریان ما؛ هر محصول با انتخاب جنس، گرماژ و خدمات تکمیلی دلخواه شما."
        />
        <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <li key={product.title}>
              <SpotlightCard theme="light" spotlightColor="var(--primary)" intensity={0.22} className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-background p-0 ring-1 ring-border transition-shadow focus-within:ring-primary hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ResponsiveImage
                    src={product.image || '/placeholder.svg'}
                    alt={`نمونه چاپ ${product.title}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-card/95 px-3 py-1 text-xs font-bold text-foreground">
                    {product.from}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-3 sm:p-5">
                  <h3 className="text-base font-extrabold text-foreground sm:text-xl">{product.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">{product.description}</p>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-2 flex w-fit items-center gap-1.5 text-sm font-bold text-primary outline-none after:absolute after:inset-0 hover:underline"
                  >
                    مشاهده جزئیات
                    <span className="sr-only">{product.title}</span>
                    <ArrowLeft className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
