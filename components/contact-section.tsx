import { Clock, Factory, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { contactInfo } from '@/lib/site-data'
import { SectionHeading } from '@/components/section-heading'

export function ContactSection() {
  const items = [
    { icon: Phone, label: 'تلفن', value: contactInfo.phone, href: contactInfo.phoneHref, ltr: true },
    { icon: Mail, label: 'ایمیل', value: contactInfo.email, href: `mailto:${contactInfo.email}`, ltr: true },
    { icon: MapPin, label: 'دفتر مرکزی و شوروم', value: contactInfo.office },
    { icon: Factory, label: 'کارگاه', value: contactInfo.workshop },
  ]

  return (
    <section id="contact" className="scroll-mt-20 bg-card pb-20 pt-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="تماس با ما"
            title="سفارش و استعلام قیمت"
            description="برای استعلام قیمت یا هماهنگی بازدید از شوروم، تماس بگیرید یا در واتساپ پیام دهید."
          />
          <div className="flex flex-wrap gap-3">
            <a
              href={contactInfo.phoneHref}
              className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground hover:opacity-90"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span dir="ltr">{contactInfo.phone}</span>
            </a>
            <a
              href={contactInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-background px-5 py-3 font-bold text-foreground ring-1 ring-border hover:bg-accent"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              پیام در واتساپ
            </a>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {items.map(({ icon: Icon, label, value, href, ltr }) => (
              <li key={label} className="flex gap-3 rounded-2xl bg-background p-4 ring-1 ring-border">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <p className="text-sm text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} dir={ltr ? 'ltr' : undefined} className="w-fit font-bold text-foreground hover:text-primary">
                      {value}
                    </a>
                  ) : (
                    <p className="font-bold leading-relaxed text-foreground">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 rounded-2xl bg-secondary p-5 text-secondary-foreground">
            <Clock className="size-5 shrink-0 text-ink-yellow" aria-hidden="true" />
            <div className="flex flex-col gap-3">
              <p className="font-extrabold">ساعات کاری</p>
              <dl className="flex flex-col gap-2">
                {contactInfo.hours.map((h) => (
                  <div key={h.day} className="flex gap-2">
                    <dt className="font-bold">{h.day}:</dt>
                    <dd className="text-secondary-foreground/80">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
