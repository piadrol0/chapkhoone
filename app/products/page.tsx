import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { ProductsSection } from '@/components/products-section'
import { SiteFooter } from '@/components/site-footer'
import { FloatingExpert } from '@/components/floating-expert'

export const metadata: Metadata = {
  title: 'پرفروش‌ترین محصولات چاپی | چاپ آتیه',
  description:
    'محبوب‌ترین محصولات چاپی چاپ آتیه را همراه با توضیحات، مشخصات و امکان مشاهده جزئیات هر محصول بررسی کنید.',
}

export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <ProductsSection />
      </main>
      <SiteFooter />
      <FloatingExpert />
    </>
  )
}
