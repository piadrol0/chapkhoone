'use client'

import { useState } from 'react'
import { createContext, useContext, type ReactNode } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { contactInfo, navLinks } from '@/lib/site-data'

const MobileNavContext = createContext<{
  open: boolean
  toggle: () => void
  close: () => void
} | null>(null)

function useMobileNav() {
  const context = useContext(MobileNavContext)
  if (!context) {
    throw new Error('Mobile navigation components must be used within MobileNavProvider')
  }
  return context
}

export function MobileNavProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <MobileNavContext.Provider
      value={{
        open,
        toggle: () => setOpen((value) => !value),
        close: () => setOpen(false),
      }}
    >
      {children}
    </MobileNavContext.Provider>
  )
}

export function MobileNavButton() {
  const { open, toggle } = useMobileNav()
  return (
    <button
      type="button"
      onClick={toggle}
      className="flex size-10 items-center justify-center rounded-md text-foreground hover:bg-accent lg:hidden"
      aria-expanded={open}
      aria-controls="mobile-nav"
      aria-label={open ? 'بستن منو' : 'باز کردن منو'}
    >
      {open ? <X className="size-5" /> : <Menu className="size-5" />}
    </button>
  )
}

export function MobileNavPanel() {
  const { open, close } = useMobileNav()

  if (!open) return null

  return (
    <nav id="mobile-nav" aria-label="منوی موبایل" className="border-t border-border bg-background lg:hidden">
      <ul className="mx-auto flex max-w-7xl flex-col px-4 py-2">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={close}
              className="block rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a
            href={contactInfo.phoneHref}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 font-bold text-primary-foreground"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span dir="ltr">{contactInfo.phone}</span>
          </a>
        </li>
      </ul>
    </nav>
  )
}
