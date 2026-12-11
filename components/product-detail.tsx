import Link from 'next/link'
import { Check, ChevronLeft, MessageCircle, Phone } from 'lucide-react'
import { contactInfo, type FeaturedProduct } from '@/lib/site-data'
import { ProductGallery } from '@/components/product-gallery'

function TagList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-lg font-extrabold text-foreground">{title}</h2>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-sm font-medium text-foreground ring-1 ring-border"
          >
            <Check className="size-3.5 text-primary" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProductDetail({ product }: { product: FeaturedProduct }) {
  return (
    <section className="py-10 lg:py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 lg:px-8">
        <nav aria-label="مسیر صفحه">
          <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-foreground">
                خانه
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronLeft className="size-4" />
            </li>
            <li>
              <Link href="/products" className="hover:text-foreground">
                محصولات
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronLeft className="size-4" />
            </li>
            <li aria-current="page" className="font-bold text-foreground">
              {product.title}
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <ProductGallery images={product.galleryImages} title={product.title} from={product.from} />

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h1 className="text-3xl font-black text-foreground text-balance lg:text-4xl">چاپ {product.title}</h1>
              <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{product.intro}</p>
            </div>

            <dl className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5 last:border-b-0"
                >
                  <dt className="text-sm text-muted-foreground">{spec.label}</dt>
                  <dd className="font-bold text-foreground">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <TagList title="انواع و مدل‌ها" items={product.options} />
            <TagList title="خدمات تکمیلی" items={product.finishes} />
            <TagList title="کاربردها" items={product.uses} />

            <div className="flex flex-col gap-4 rounded-2xl bg-secondary p-5 text-secondary-foreground sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <p className="font-extrabold">استعلام قیمت {product.title}</p>
                <p className="text-sm text-secondary-foreground/70">مشاوره و برآورد قیمت رایگان است.</p>
              </div>
              <div className="flex gap-2">
                <a
                  href={contactInfo.phoneHref}
                  className="flex items-center gap-2 rounded-full bg-ink-yellow px-4 py-2.5 text-sm font-bold text-foreground hover:opacity-90"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  تماس
                </a>
                <a
                  href={contactInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-sm font-bold text-foreground hover:bg-accent"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  واتساپ
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
