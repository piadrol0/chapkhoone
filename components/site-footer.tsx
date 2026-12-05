import { Logo } from '@/components/logo'
import { catalogItems, contactInfo, navLinks } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="cmyk-bar h-1.5" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Logo inverted />
          <p className="leading-relaxed text-secondary-foreground/70">
            ارائه تمام خدمات طراحی و چاپ افست اختصاصی با قیمت مناسب، کیفیت تضمینی و تحویل سریع.
          </p>
        </div>
        <nav aria-label="دسترسی سریع" className="flex flex-col gap-3">
          <h2 className="font-bold">دسترسی سریع</h2>
          <ul className="flex flex-col gap-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3">
          <h2 className="font-bold">محصولات پرطرفدار</h2>
          <ul className="grid grid-cols-2 gap-2">
            {catalogItems.slice(0, 10).map((i) => (
              <li key={i.name}>
                <a href="#catalog" className="text-secondary-foreground/70 hover:text-secondary-foreground">
                  {i.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-bold">ارتباط با ما</h2>
          <address className="flex flex-col gap-2 not-italic leading-relaxed text-secondary-foreground/70">
            <span>{contactInfo.office}</span>
            <a href={contactInfo.phoneHref} dir="ltr" className="w-fit font-bold text-ink-yellow">
              {contactInfo.phone}
            </a>
            <a href={`mailto:${contactInfo.email}`} className="w-fit hover:text-secondary-foreground">
              {contactInfo.email}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-secondary-foreground/60 lg:px-8">
          © ۱۴۰۵ چاپخانه چاپ‌نگار. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  )
}
