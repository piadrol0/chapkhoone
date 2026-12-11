'use client'

import { useState } from 'react'
import Image from 'next/image'

const views = [
    { label: 'تصویر ۱' },
    { label: 'تصویر ۲' },
    { label: 'تصویر ۳' },
    { label: 'تصویر ۴' },
]

export function ProductGallery({
    images,
    title,
    from,
}: {
    images: [string, string, string, string]
    title: string
    from: string
}) {
    const [selectedView, setSelectedView] = useState(0)
    const activeView = views[selectedView]
    const activeImage = images[selectedView]

    return (
        <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-border">
                <Image
                    src={activeImage || '/placeholder.svg'}
                    alt={`نمونه چاپ ${title}، ${activeView.label}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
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
                            src={images[index] || '/placeholder.svg'}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 12vw, 25vw"
                            className="object-cover"
                            aria-hidden="true"
                        />
                    </button>
                ))}
            </div>
        </div>
    )
}