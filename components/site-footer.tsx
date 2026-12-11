import { Logo } from '@/components/logo'
import { catalogItems, contactInfo, navLinks } from '@/lib/site-data'
import Image from 'next/image'
export function SiteFooter() {
  const socialLinks = [
    { label: 'تلگرام', href: 'https://t.me/989101876181', image: '/images/telegram.svg', borderColor: '#1d93d2' },
    { label: 'واتساپ', href: contactInfo.whatsappHref, image: '/images/whatsapp.svg', borderColor: '#23b33a' },
    { label: 'بله', href: 'https://ble.ir/chapeatieh', image: '/images/bale.svg', borderColor: '#4cebb4' },
    { label: 'ایتا', href: 'https://eitaa.com/chapeatieh', image: '/images/eitaa.svg', borderColor: '#e37600' },
    { label: 'اینستاگرام', href: 'https://instagram.com/atiehprint', image: '/images/instagram.svg', borderColor: '#c837ab' },
  ]

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="cmyk-bar h-1.5" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <Logo imageSrc="/images/atie.png" inverted />
          <p className="leading-relaxed  text-secondary-foreground/70">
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
            <ul className="mt-2 flex items-center gap-2" aria-label="شبکه‌های اجتماعی">
              {socialLinks.map(({ label, href, image, borderColor }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    style={{ "--social-color": borderColor } as React.CSSProperties}
                    className="flex size-11 items-center justify-center rounded-full border border-transparent hover:border-[var(--social-color)] text-secondary-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-yellow"

                  >
                    <Image src={image} alt="" width={24} height={24} className="size-6 object-contain" />
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm sm:flex-row lg:px-8">
          <p className="text-secondary-foreground/60">
            © ۱۴۰۵ چاپخانه چاپ آتیه. تمامی حقوق محفوظ است.
          </p>



          <a
            href="https://portfolio-mu-tawny-26.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-secondary-foreground/60 transition-colors hover:text-ink-yellow"
          >
            ™Piadrol
          </a>

        </div>
      </div>
    </footer>
  )
}
