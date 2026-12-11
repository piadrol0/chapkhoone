'use client'

import { Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { MessageCircle, Phone } from 'lucide-react'
import Image from 'next/image'
import { contactInfo, experts } from '@/lib/site-data'
import 'swiper/css'
import SpotlightCard from '@/components/react-bits/spotlight-card'

const avatarColors = [
  'bg-primary text-primary-foreground',
  'bg-ink-magenta text-primary-foreground',
  'bg-ink-yellow text-foreground',
]

function ExpertCard({ expert, index }: { expert: (typeof experts)[number]; index: number }) {
  return (
    <SpotlightCard theme="light" spotlightColor="var(--primary)" intensity={0.16} className="flex h-full flex-col gap-5 rounded-2xl bg-background p-5 ring-1 ring-border">
      <div className="flex flex-1 items-center gap-4">
        <span
          className={`flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full ${avatarColors[index % avatarColors.length]}`}
          aria-hidden="true"
        >
          <Image src="/images/icon.svg" alt="" width={40} height={40} className="size-10 object-contain" />
        </span>
        <div className="flex flex-col gap-0.5">
          <p className="font-extrabold text-foreground">{expert.name}</p>
          <p className="text-sm font-medium text-primary">{expert.role}</p>
          <p className="text-sm text-muted-foreground">{expert.focus}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <a
          href={contactInfo.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:opacity-90"
        >
          <Phone className="size-4" aria-hidden="true" />
          تماس
          <span className="sr-only">با {expert.name}</span>
        </a>
        <a
          href={contactInfo.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-bold text-foreground ring-1 ring-border hover:bg-accent"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          واتساپ
          <span className="sr-only">با {expert.name}</span>
        </a>
      </div>
    </SpotlightCard>
  )
}

export function ExpertCarousel() {
  return (
    <>
      <ul className="hidden w-full grid-cols-3 gap-4 md:grid">
        {experts.map((expert, index) => (
          <li key={expert.name}>
            <ExpertCard expert={expert} index={index} />
          </li>
        ))}
      </ul>
      <div className="w-full md:hidden">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: false }}
          loop
          slidesPerView={1}
          spaceBetween={16}
          className="mx-auto w-full max-w-xl"
          aria-label="کارشناسان چاپ آتیه"
        >
          {experts.map((expert, index) => (
            <SwiperSlide key={expert.name}>
              <ExpertCard expert={expert} index={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  )
}
