'use client'

import LogoLoop from '@/components/LogoLoop'
import { SectionHeading } from '@/components/section-heading'

const brandLogos = [
  { src: '/images/cocacola.svg', alt: 'Coca-Cola', title: 'Coca-Cola' },
  { src: '/images/PepsiLogo.png', alt: 'Pepsi', title: 'Pepsi' },
  { src: '/images/Nami.webp', alt: 'Nami', title: 'Nami Khodro' },
  {src: '/images/Jojo.png', alt: 'JOJO', title: 'Jojo' },
  { node: <img src="/images/sadad.svg" alt="Sadad" className="block mb-4 h-[clamp(22px,6vw,36px)] w-auto object-contain" />, title: 'Sadad' },
]

const repeatedBrandLogos = [...brandLogos, ...brandLogos, ...brandLogos]

export function PrintSamplesLoop() {
  return (
    <section className="bg-card py-8! md:py-16 ">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 lg:px-8">
        <SectionHeading
          eyebrow="همکاری با برندهای برتر"
          title="نمونه‌های چاپی ما"
          description=""
          className=" text-right py-2 my-2 "
        />
        <LogoLoop
          logos={repeatedBrandLogos}
          speed={60}
          direction="left"
          logoHeight={72}
          gap={70}
          labels="below"
          scaleOnHover
          pauseOnHover={false}
          intro={true}
          ariaLabel="لوگوهای Coca-Cola، Pepsi و Namikhodro"
          style={{
            direction: 'ltr',
            '--logoloop-logoHeight': 'clamp(48px, 12vw, 72px)',
            '--logoloop-gap': 'clamp(20px, 6vw, 40px)',
          } as React.CSSProperties}
        />
      </div>
    </section>
  )
}
