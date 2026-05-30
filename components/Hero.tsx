'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/motion'

export default function Hero() {
  return (
    <section className="flex items-center pt-30 bg-[#efeeec]">
      <div className="max-w-[1000px] mx-auto px-4 w-full">
        <div className="mx-auto text-center mt-10 mb-1">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '32px',
              padding: '0 24px',
            }}
          >
            <h1
              aria-label="Learn to create premium AI images and videos for your brand"
              style={{
                fontSize: 'clamp(42px, 5vw, 60px)',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-0.06em',
                color: '#2A1714',
                textAlign: 'center',
                maxWidth: '860px',
                margin: '0 auto',
                fontFamily: 'var(--font-hanken), sans-serif',
              }}
            >
              <span style={{ display: 'block', marginBottom: '6px' }}>
                Learn to create premium AI images
              </span>
              <span style={{ display: 'block' }}>
                and videos
                <span
                  style={{
                    fontStyle: 'italic',
                    fontWeight: 500,
                    color: '#B7A39D',
                    fontFamily: 'Georgia, serif',
                    letterSpacing: '-0.03em',
                    marginLeft: '8px',
                  }}
                >
                  for your brand
                </span>
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(16px, 1.5vw, 20px)',
                lineHeight: 1.35,
                letterSpacing: '-0.02em',
                color: '#4A3A36',
                textAlign: 'center',
                maxWidth: '560px',
                margin: 0,
                fontFamily: 'var(--font-hanken), sans-serif',
              }}
            >
              Step-by-step systems to generate, edit, and scale high-end
              branded content using AI.
            </p>

           
          </motion.div>
        </div>
      </div>
    </section>
  )
}
