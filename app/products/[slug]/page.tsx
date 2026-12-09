import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { featuredProducts, getProduct } from '@/lib/site-data'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { FloatingExpert } from '@/components/floating-expert'
import { ProductDetail } from '@/components/product-detail'
import { RelatedProducts } from '@/components/related-products'

export function generateStaticParams() {
  return featuredProducts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  return {
    title: `چاپ ${product.title} | چاپ آتیه`,
    description: product.intro,
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  return (
    <>
      <SiteHeader />
      <main>
        <ProductDetail product={product} />
        <RelatedProducts currentSlug={product.slug} />
      </main>
      <SiteFooter />
      <FloatingExpert />
    </>
  )
}
