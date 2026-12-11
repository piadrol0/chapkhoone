'use client'

import LogoLoop from '@/components/LogoLoop'
import { SectionHeading } from '@/components/section-heading'

const brandLogos = [
  { src: '/images/cocacola.svg', alt: 'Coca-Cola', title: 'Coca-Cola' },
  { src: '/images/amazon.svg', alt: 'Amazon', title: 'Amazon' },
  { src: '/images/bmw.svg', alt: 'BMW', title: 'BMW' },
  {src: '/images/ps5.svg', alt: 'PS5', title: 'PS5' },
]

const repeatedBrandLogos = [...brandLogos, ...brandLogos, ...brandLogos]

export function PrintSamplesLoop() {
  return (
    <section className="bg-card py-12 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 lg:px-8">
        <SectionHeading
          eyebrow="همکاری با برندهای برتر"
          title="نمونه‌های چاپی ما"
          description=""
          className="items-center text-center"
        />
        <LogoLoop
          logos={repeatedBrandLogos}
          speed={60}
          direction="left"
          logoHeight={72}
          gap={40}
          labels="below"
          scaleOnHover
          pauseOnHover={false}
          intro={false}
          ariaLabel="لوگوهای Coca-Cola، Amazon و BMW"
          style={{ direction: 'ltr' }}
        />
      </div>
    </section>
  )
}
