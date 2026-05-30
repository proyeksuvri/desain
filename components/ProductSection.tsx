'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '@/lib/motion'

interface ProductCardProps {
  title: string
  description: string
  href: string
  imageSrc: string
  imageAlt: string
  isNew?: boolean
  hasPacks?: boolean
  hasSplit?: boolean
  minHeight?: string
  priority?: boolean
  sizes?: string
}

function ProductCard({
  title,
  description,
  href,
  imageSrc,
  imageAlt,
  isNew = false,
  hasPacks = false,
  hasSplit = false,
  minHeight = '360px',
  priority = false,
  sizes = '100vw',
}: ProductCardProps) {
  if (hasSplit) {
    // Horizontal split layout for cards 1+2
    return (
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="flex flex-col md:flex-row rounded-[28px] overflow-hidden group"
        style={{ minHeight }}
      >
        {/* Image side */}
        <div className="relative w-full md:w-1/2 min-h-[300px]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority={priority}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes={sizes}
          />
        </div>

        {/* Text side */}
        <div className="w-full md:w-1/2 p-10 bg-[#241917] flex flex-col justify-end relative">
          {isNew && (
            <span className="absolute top-6 right-6 bg-[#efeeec] text-[#221F1F] text-[12px] font-semibold px-3 py-1 rounded-full">
              NEW
            </span>
          )}
          <h4
            className="text-white mb-4"
            style={{
              fontSize: 'clamp(20px, 2.5vw, 28px)',
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: '-0.04em',
              fontFamily: 'var(--font-hanken), sans-serif',
            }}
          >
            {title}
          </h4>
          <p className="text-white/80 text-[16px] leading-[1.5] mb-8">{description}</p>
          <Link
            href={href}
            className="inline-flex items-center justify-center bg-white text-black text-[14px] font-medium px-8 py-3 rounded-xl hover:scale-[1.02] transition-transform duration-300 w-fit"
          >
            Learn more
          </Link>
        </div>
      </motion.div>
    )
  }

  // Full-bleed layout for cards 3+4
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="relative w-full rounded-[28px] overflow-hidden group"
      style={{ minHeight }}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority={priority}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        sizes={sizes}
      />

      <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12">
        {isNew && (
          <span className="absolute top-5 right-5 bg-black text-white text-[11px] font-bold px-3 py-1 rounded-md tracking-widest uppercase">
            NEW
          </span>
        )}

        <div className="max-w-[520px]">
          <h4
            className="text-white mb-3"
            style={{
              fontSize: 'clamp(24px, 3vw, 40px)',
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: '-0.05em',
              fontFamily: 'var(--font-hanken), sans-serif',
            }}
          >
            {title}
          </h4>

          <p className="text-white/90 text-[14px] md:text-[16px] leading-[1.5]">
            {description}
          </p>
        </div>

        <div>
          {hasPacks ? (
            <div className="flex flex-wrap gap-4">
              <Link
                href="#beauty"
                className="text-white border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition-all duration-300"
              >
                Beauty Pack
              </Link>
              <Link
                href="#jewelry"
                className="text-white border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition-all duration-300"
              >
                Jewelry Pack
              </Link>
            </div>
          ) : (
            <Link
              href={href}
              className="inline-flex items-center justify-center bg-white text-black text-[15px] font-medium px-8 py-3.5 rounded-xl hover:scale-[1.02] transition-transform duration-300 w-[260px]"
            >
              Learn more
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function ProductSection() {
  return (
    <section id="products" className="bg-[#efeeec] pt-20 pb-16">
      <div className="max-w-[1000px] mx-auto px-4">
        <div className="flex flex-col space-y-6">

          {/* Card 1 — full-bleed */}
          <ProductCard
            title="Branded AI Claude Course"
            description="Generate video clips featuring your products or services for your socials or ads, showing what they look like in action."
            href="#"
            imageSrc="/images/img2.png"
            imageAlt="Branded AI Claude Course"
            isNew
            priority
            sizes="100vw"
            minHeight="420px"
          />

          {/* Card 2 — full-bleed */}
          <ProductCard
            title="Branded AI Editing Course"
            description="Go beyond generation. Learn advanced AI workflows to create high-end video ads, including model swaps, outfit changes, product placement, voiceovers, and editing."
            href="#"
            imageSrc="/images/img3.png"
            imageAlt="Branded AI Editing Course"
            sizes="100vw"
            minHeight="420px"
          />

          {/* Cards 3+4 — 2-col grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProductCard
              title="Branded AI Guide"
              description="Learn how to generate aesthetic, brand-consistent images and short clips using AI. Perfect for beginners."
              href="#"
              imageSrc="/images/img4.png"
              imageAlt="Branded AI Guide"
              sizes="(max-width: 768px) 100vw, 50vw"
              minHeight="420px"
            />
            <ProductCard
              title="Prompt Packs"
              description="Pre-made prompts for beauty and jewelry industries. Generate images with models to give a sense of scale and fit."
              href="#"
              imageSrc="/images/img2.png"
              imageAlt="Prompt Packs"
              hasPacks
              sizes="(max-width: 768px) 100vw, 50vw"
              minHeight="420px"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
