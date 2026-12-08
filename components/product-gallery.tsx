'use client'

import { useState } from 'react'
import Image from 'next/image'

const views = [
    { label: 'نمای کلی', position: '50% 50%' },
    { label: 'جزئیات سمت چپ', position: '22% 50%' },
    { label: 'جزئیات سمت راست', position: '78% 50%' },
    { label: 'جزئیات بالا', position: '50% 22%' },
]

export function ProductGallery({ image, title, from }: { image: string; title: string; from: string }) {
    const [selectedView, setSelectedView] = useState(0)
    const activeView = views[selectedView]

    return (
        <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-border">
                <Image
                    src={image || '/placeholder.svg'}
                    alt={`نمونه چاپ ${title}، ${activeView.label}`}
                    fill
                    priority
                      loading="eager"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: activeView.position }}
                />
                <span className="absolute top-4 right-4 rounded-full bg-card/95 px-3 py-1 text-sm font-bold text-foreground">
                    {from}
                </span>
            </div>

            <div className="grid grid-cols-4 gap-5" role="group" aria-label="انتخاب نمای تصویر محصول">
                {views.map((view, index) => (
                    <button
                        key={view.label}
                        type="button"
                        aria-label={view.label}
                        aria-pressed={selectedView === index}
                        onClick={() => setSelectedView(index)}
                        className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl mt-2.5 ring-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${selectedView === index ? 'ring-primary' : 'ring-border hover:ring-muted-foreground'
                            }`}
                    >
                        <Image
                            src={image || '/placeholder.svg'}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 12vw, 25vw"
                            className="object-cover"
                            style={{ objectPosition: view.position }}
                            aria-hidden="true"
                        />
                    </button>
                ))}
            </div>
        </div>
    )
}