'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { overlayVariants, stagger, navItemVariants } from '@/lib/motion'

const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Collaborations', href: '#collaborations' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#efeeec]/90 backdrop-blur-sm">
        <div className="w-full px-6">
          <div className="flex items-center justify-between py-4">

            {/* Logo */}
            <Link
              href="/"
              className="flex flex-col leading-[0.9] tracking-[-0.04em]"
              onClick={() => setOpen(false)}
            >
              <span className="text-[13px] font-[800] text-[#221F1F]">MOBILE</span>
              <span className="text-[13px] font-[800] italic text-[#221F1F]">EDITING</span>
              <span className="text-[13px] font-[800] text-[#221F1F]">CLUB</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-[42px]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative group text-[14px] font-[700] tracking-[-0.03em] leading-none text-[#2A1714] uppercase"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#2A1714] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}

              {/* Careers */}
              <Link
                href="#careers"
                className="relative group flex items-center gap-1.5 text-[14px] font-[700] tracking-[-0.03em] leading-none text-[#2A1714] uppercase"
              >
                Careers
                <span className="bg-[#241917] text-white text-[8px] font-bold px-1.5 py-[2px] rounded-full uppercase leading-none tracking-[0.03em]">
                  Hiring
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#2A1714] transition-all duration-300 group-hover:w-full" />
              </Link>
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <Link
                href="#products"
                className="inline-flex items-center justify-center h-[42px] px-7 rounded-full bg-[#241917] text-white text-[13px] font-[700] tracking-[-0.02em] hover:opacity-90 transition-opacity duration-200"
              >
                Our Products
              </Link>
            </div>

            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span className={`block w-6 h-px bg-[#221F1F] transition-all duration-300 origin-center ${open ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-px bg-[#221F1F] transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-px bg-[#221F1F] transition-all duration-300 origin-center ${open ? '-rotate-45 -translate-y-2.5' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            variants={overlayVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-40 bg-[#efeeec] flex flex-col"
          >
            <div className="max-w-[1440px] mx-auto px-6 flex-1 flex flex-col justify-center">
              <motion.nav variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <motion.div key={link.href} variants={navItemVariants}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block text-[#221F1F] hover:text-[#6D8293] transition-colors duration-200 py-4 border-b border-[#d0c4c4] text-[40px] font-[700] tracking-[-0.04em] leading-none"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div variants={navItemVariants}>
                  <Link
                    href="#careers"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 text-[#221F1F] hover:text-[#6D8293] transition-colors duration-200 py-4 border-b border-[#d0c4c4] text-[40px] font-[700] tracking-[-0.04em] leading-none"
                  >
                    Careers
                    <span className="bg-[#241917] text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-[0.03em]">Hiring</span>
                  </Link>
                </motion.div>
              </motion.nav>
              <motion.div variants={navItemVariants} className="mt-12">
                <Link
                  href="#products"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center h-[42px] px-7 rounded-full bg-[#241917] text-white text-[13px] font-[700] tracking-[-0.02em]"
                >
                  Our Products
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
