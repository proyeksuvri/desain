import type { Metadata } from 'next'
import { Hanken_Grotesk, Playfair_Display } from 'next/font/google'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import './globals.css'

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  style: ['italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Mobile Editing Club — AI Content Creation Education',
  description:
    'Learn to create premium AI images and videos for your brand. Step-by-step systems trusted by 1,300+ creators.',
  openGraph: {
    title: 'Mobile Editing Club',
    description: 'Premium AI content creation education for brands.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#efeeec] text-[#221F1F] antialiased">
        <Nav />
        <main className="flex-1 pb-24 bg-[#efeeec]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
