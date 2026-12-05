import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ProductsSection } from '@/components/products-section'
import { CatalogSection } from '@/components/catalog-section'
import { ProcessSection } from '@/components/process-section'
import { ExpertSection } from '@/components/expert-section'
import { FaqSection } from '@/components/faq-section'
import { ContactSection } from '@/components/contact-section'
import { SiteFooter } from '@/components/site-footer'
import { FloatingExpert } from '@/components/floating-expert'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ProductsSection />
        <CatalogSection />
        <ProcessSection />
        <ExpertSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <FloatingExpert />
    </>
  )
}
