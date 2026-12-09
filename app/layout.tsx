import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Vazirmatn } from 'next/font/google'
import './globals.css'

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '  چاپ آتیه |چاپ افست، دیجیتال و بسته بندی اختصاصی',
  description:
    `سازمان چاپ آتیه؛چاپ افست اختصاصی جعبه ، شاپینگ بگ ،کاتالوگ ،بروشور ، ست اداری ، لیبل با مشاوره کارشناسی رایگان`,
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/images/atie.png', media: '(prefers-color-scheme: light)' },
      { url: '/images/atie.png', media: '(prefers-color-scheme: dark)' },
      { url: '/images/atie.png', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1b2340',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} bg-background`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
