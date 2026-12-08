import Link from 'next/link'
import { featuredProducts } from '@/lib/site-data'
import { ResponsiveImage } from '@/components/responsive-image'

export function RelatedProducts({ currentSlug }: { currentSlug: string }) {
  const others = featuredProducts.filter((p) => p.slug !== currentSlug).slice(0, 4)

  return (
    <section className="bg-card py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 lg:px-8">
        <h2 className="text-2xl font-extrabold text-foreground">سایر محصولات</h2>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {others.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/products/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl bg-background ring-1 ring-border transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ResponsiveImage
                    src={p.image || '/placeholder.svg'}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="p-4 font-bold text-foreground">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
