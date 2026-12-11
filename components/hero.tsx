import { Hero3DCard } from './hero-3d-card'
import { ArrowLeft, Headset } from 'lucide-react'
import CountUp from './CountUpProps'

const trust = [
  { count: 20, suffix: " سال", label: "سابقه در بورس چاپ" },
  { count: 150, suffix: " عدد", label: "محصول چاپی" },
  { value: 'رایگان', label: 'مشاوره و کارشناسی   اولیه' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6">
          <p className="flex w-fit items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-medium text-accent-foreground">
            <span className="size-2 rounded-full bg-ink-magenta" aria-hidden="true" />
            چاپ افست اختصاصی با دستگاه‌های هایدلبرگ
          </p>
          <h1 className="text-4xl font-black leading-tight text-balance text-foreground md:text-5xl lg:text-6xl">
            از ایده تا چاپ،
            <br />
            <span className="relative inline-block text-primary">
              رنگ دقیق
              <span className="absolute inset-x-0 -bottom-1 h-2 rounded-full bg-ink-yellow/70" aria-hidden="true" />
            </span>{' '}
            و تحویل به‌موقع
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            کاتالوگ، بروشور، ست اداری، جعبه، شاپینگ بگ و لیبل را با مشاوره رایگان کارشناس، ماکت اولیه و نظارت مستقیم بر
            رنگ سفارش دهید. ارسال به سراسر ایران.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#expert"
              className="flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Headset className="size-5" aria-hidden="true" />
              مشاوره با کارشناس
            </a>
            <a
              href="#catalog"
              className="flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 font-bold text-foreground transition-colors hover:bg-accent"
            >
              مشاهده کاتالوگ
              <ArrowLeft className="size-5" aria-hidden="true" />
            </a>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {trust.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="text-sm text-muted-foreground">{item.label}</dt>
                <dd className="text-xl font-extrabold text-foreground md:text-2xl">
                  {item.count !== undefined ? (
                    <bdi dir="rtl" className="inline-flex flex-row-reverse">
                      <CountUp
                        to={item.count}
                        prefix="+"
                        suffix={item.suffix}
                        duration={2}
                        trigger="view"
                      />
                    </bdi>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <Hero3DCard />        <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-lg ring-1 ring-border md:right-8">
            <div className="flex flex-col gap-1" aria-hidden="true">
              <span className="h-2 w-16 rounded-full bg-primary" />
              <span className="h-2 w-12 rounded-full bg-ink-magenta" />
              <span className="h-2 w-14 rounded-full bg-ink-yellow" />
              <span className="h-2 w-10 rounded-full bg-foreground" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">کنترل رنگ CMYK</p>
              <p className="text-xs text-muted-foreground">پروف و QC چندمرحله‌ای</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
