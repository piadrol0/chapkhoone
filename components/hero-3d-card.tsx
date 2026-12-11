'use client'

import Image from 'next/image'
import { useRef } from 'react'

export function Hero3DCard() {
  const cardRef = useRef<HTMLDivElement>(null)

  function moveCard(event: React.PointerEvent<HTMLDivElement>) {
    const card = cardRef.current
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = card.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    card.style.setProperty('--tilt-x', `${-y * 7}deg`)
    card.style.setProperty('--tilt-y', `${x * 7}deg`)
  }

  function resetCard() {
    cardRef.current?.style.setProperty('--tilt-x', '0deg')
    cardRef.current?.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={moveCard}
      onPointerLeave={resetCard}
      className="hero-3d-card relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-1 ring-border"
    >
      <Image
        src="/images/hero-press.webp"
        alt="دستگاه چاپ افست در حال چاپ برگ‌های رنگی"
        fill
        priority
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
      <div className="hero-3d-glint" aria-hidden="true" />
    </div>
  )
}
