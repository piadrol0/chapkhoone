import { Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import { contactInfo, navLinks } from '@/lib/site-data'
import { MobileNavButton, MobileNavPanel, MobileNavProvider } from '@/components/mobile-nav'

export function SiteHeader() {
  return (
    <MobileNavProvider>
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="cmyk-bar h-1" aria-hidden="true" />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
          <Logo imageSrc="/images/atie.png" />

          <nav aria-label="منوی اصلی" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.label === 'محصولات' ? '/#products' : link.href}
                    className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={contactInfo.phoneHref}
              className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 sm:flex"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span dir="ltr">{contactInfo.phone}</span>
            </a>
            <MobileNavButton />
          </div>
        </div>
        <MobileNavPanel />
      </header>
    </MobileNavProvider>
  )
}
