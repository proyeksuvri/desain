'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOnce } from '@/lib/motion'

const TESTIMONIALS = [
  {
    quote:
      'We replaced expensive product shoots with AI shop images that look just as professional. Updating our store visuals is faster and far more flexible.',
    author: 'Mona Wiegand',
    role: 'Brand Owner',
    avatar: 'https://i.pravatar.cc/96?img=47',
  },
  {
    quote:
      'Our ads perform on a completely different level now. With AI-generated images and videos, we create scroll-stopping creatives that look premium, feel native, and consistently outperform our old ads.',
    author: 'Marian Pohl',
    role: 'Agency Owner',
    avatar: 'https://i.pravatar.cc/96?img=11',
  },
  {
    quote:
      'Mobile Editing Club has been a big help for our team. We\'ve learned how to guide AI toward our vision, edit generations to match our product renders, and understand AI\'s limits so we don\'t waste time.',
    author: 'Cody Deer',
    role: 'Agency Owner',
    avatar: 'https://i.pravatar.cc/96?img=52',
  },
  {
    quote:
      'We replaced expensive product shoots with AI shop images that look just as professional. Our store feels cleaner, more consistent, and far easier to update.',
    author: 'Tom Wang',
    role: 'Brand Owner',
    avatar: 'https://i.pravatar.cc/96?img=68',
  },
  {
    quote:
      'We can now test creatives at scale without burning budget. AI visuals helped us cut ad costs while identifying winning ads much faster.',
    author: 'Joey de Wit',
    role: 'Agency Owner',
    avatar: 'https://i.pravatar.cc/96?img=33',
  },
  {
    quote:
      'Launching campaigns is no longer a bottleneck. We create campaign visuals instantly, test multiple angles at once, and scale what works without delays or extra costs.',
    author: 'Tony Marchetti',
    role: 'Agency Owner',
    avatar: 'https://i.pravatar.cc/96?img=59',
  },
  {
    quote:
      'Video ads used to slow everything down. Now we generate, edit, and iterate high-performing video creatives in minutes, giving us way more freedom to test and scale fast.',
    author: 'Lars Leitzig',
    role: 'Agency Owner',
    avatar: 'https://i.pravatar.cc/96?img=15',
  },
  {
    quote:
      'We finally post consistently without creative burnout. AI content makes it easy to stay on-brand while producing fresh social visuals daily.',
    author: 'Sarah M.',
    role: 'Brand Owner',
    avatar: 'https://i.pravatar.cc/96?img=44',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-[#efeeec] pt-16 pb-16">
      <div className="max-w-[1000px] mx-auto px-4">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-16 text-center"
        >
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              color: '#221F1F',
              maxWidth: '700px',
              margin: '0 auto 32px',
              fontFamily: 'var(--font-hanken), sans-serif',
            }}
          >
            Brands and Creators that already scaled their content production with AI
          </h2>
          <a
            href="#products"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#221F1F',
              color: '#efeeec',
              fontSize: '14px',
              fontWeight: 600,
              padding: '14px 28px',
              borderRadius: '8px',
              fontFamily: 'var(--font-hanken), sans-serif',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
            }}
          >
            Discover our products
          </a>
        </motion.div>

        {/* Testimonial grid — 4-col masonry */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-white rounded-2xl p-6 flex flex-col gap-5 shadow-sm"
            >
              <blockquote
                className="text-[#221F1F] leading-relaxed flex-1"
                style={{ fontSize: '14px', lineHeight: '1.6' }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <footer className="flex items-center gap-3">
                <Image
                  src={t.avatar}
                  alt={t.author}
                  width={40}
                  height={40}
                  className="rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <p className="text-[#221F1F] text-[13px] font-bold leading-tight">{t.author}</p>
                  <p className="text-[#7f7575] text-[12px] mt-0.5">{t.role}</p>
                </div>
              </footer>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
