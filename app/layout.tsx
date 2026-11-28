import type { Metadata } from 'next'
import { Inter, Instrument_Serif, JetBrains_Mono, Pinyon_Script } from 'next/font/google'
import { site, navLinks } from '@/lib/content'
import Header from './components/ui/header'
import Footer from './components/ui/footer'
import ChapterIndex from './components/ui/chapter-index'
import EnterMotion from './components/ui/enter-motion'
import FloatingStars from './components/ui/floating-stars'
import PointerChrome from './components/ui/pointer-chrome'
import SmoothScroll from './components/ui/smooth-scroll'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
})
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', preload: false })
const pinyon = Pinyon_Script({ subsets: ['latin'], weight: '400', variable: '--font-pinyon', preload: false })

export const metadata: Metadata = {
  title: site.meta.title,
  description: site.meta.description,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrument.variable} ${jetbrains.variable} ${pinyon.variable}`}
    >
      <body className="font-sans antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          {site.nav.skip}
        </a>
        <Header labels={site.nav} columns={site.header} links={navLinks} />
        <main id="content">{children}</main>
        <Footer />
        <ChapterIndex links={navLinks} />
        <EnterMotion />
        <FloatingStars />
        <PointerChrome />
        <SmoothScroll />
      </body>
    </html>
  )
}
