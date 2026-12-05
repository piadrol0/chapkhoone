import { MessageCircle, Phone } from 'lucide-react'
import { contactInfo, experts } from '@/lib/site-data'
import { SectionHeading } from '@/components/section-heading'

const avatarColors = ['bg-primary text-primary-foreground', 'bg-ink-magenta text-primary-foreground', 'bg-ink-yellow text-foreground']

export function ExpertSection() {
  return (
    <section id="expert" className="scroll-mt-20 bg-card py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="کارشناس"
            title="مشاوره تخصصی و رایگان پیش از سفارش"
            description="کارشناسان ما در انتخاب بهترین کاغذ، روش چاپ و خدمات تکمیلی متناسب با بودجه شما راهنمایی‌تان می‌کنند."
          />
          <ul className="grid gap-4 md:grid-cols-3">
            {experts.map((expert, i) => (
              <li
                key={expert.name}
                className="flex flex-col gap-5 rounded-2xl bg-background p-5 ring-1 ring-border"
              >
                <div className="flex flex-1 items-center gap-4">
                  <span
                    className={`flex size-14 shrink-0 items-center justify-center rounded-full text-lg font-black ${avatarColors[i % avatarColors.length]}`}
                    aria-hidden="true"
                  >
                    {expert.initials}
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
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
