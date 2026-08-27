"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { WordReveal } from "@/components/motion/reveal"
import { BookingCta } from "@/components/booking/booking-cta"
import { blurProps } from "@/lib/utils"

const stats = [
  { value: "1995", label: "Tufts DMD" },
  { value: "2007", label: "Invisalign provider" },
  { value: "100%", label: "Metal-free crowns" },
]

export function Hero() {
  const reduced = useReducedMotion()

  return (
    <section className="relative overflow-hidden">
      {/* Warm, slowly drifting light behind the whole hero. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-32 -top-40 h-[38rem] w-[38rem] rounded-full bg-ember/15 blur-[140px] animate-drift" />
        <div className="absolute -right-24 top-24 h-[30rem] w-[30rem] rounded-full bg-amber/20 blur-[130px] animate-drift [animation-delay:-6s]" />
        <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-azure/10 blur-[120px] animate-drift [animation-delay:-11s]" />
      </div>
      <div className="grain pointer-events-none absolute inset-0 -z-10" aria-hidden />

      <div className="shell grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-2 pr-4 text-xs backdrop-blur"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ember/12 text-ember">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="text-muted">
              Cosmetic &amp; general dentistry · Buckhead, Atlanta
            </span>
          </motion.div>

          <h1 className="mt-7 text-[2.6rem] leading-[1.04] sm:text-[3.4rem] lg:text-[4.25rem]">
            <WordReveal text="A 21st century dental office" delay={0.15} />
            <span className="block">
              <WordReveal
                text="with a new approach"
                delay={0.42}
                emphasis={["new"]}
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Dr. Brock Tekin&rsquo;s focus is state-of-the-art dentistry in a
            uniquely nontraditional setting — comfortable, unintimidating, and
            hung with original art. Everything from a basic cleaning to a full
            cosmetic makeover.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <BookingCta size="lg">
              Book online
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
            </BookingCta>
            <Link
              href="/procedures"
              className="group inline-flex h-13 items-center gap-3 rounded-full border border-line-strong px-6 text-[0.95rem] transition-colors hover:border-ember hover:text-ember"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ember/12 text-ember transition-transform duration-300 group-hover:scale-110">
                <Play className="h-3 w-3 fill-current" />
              </span>
              See real results
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl text-ember sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          {/* One of the oils hanging in the office, peeking out from behind. */}
          <motion.div
            animate={reduced ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-3 top-8 z-0 hidden h-44 w-36 overflow-hidden rounded-2xl shadow-float ring-1 ring-black/10 sm:block lg:-left-10 lg:h-56 lg:w-44"
          >
            <Image
              src="/art/art-3.webp"
              alt="Twilight Road Through Tuscany by Ruth Barett, hanging in the office"
              fill
              sizes="(min-width: 1024px) 176px, 144px"
              className="object-cover"
              {...blurProps("/art/art-3.webp")}
            />
          </motion.div>

          {/* The studio sweep is cut away, so the panel behind can carry the theme. */}
          <div className="relative z-10 overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-amber/25 via-background-alt to-ember/15 shadow-float ring-1 ring-line">
            <div
              className="absolute inset-0 bg-[radial-gradient(circle_at_58%_38%,var(--surface)_0%,transparent_62%)]"
              aria-hidden
            />
            <Image
              src="/invisalign-woman-cutout.webp"
              alt="A patient holding a clear Invisalign aligner"
              width={1200}
              height={800}
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="relative h-full w-full object-cover"
              preload
              {...blurProps("/invisalign-woman-cutout.webp")}
            />
          </div>

          <motion.div
            animate={reduced ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 left-4 z-20 rounded-2xl bg-ink px-5 py-3.5 text-on-ink shadow-float sm:-bottom-6 sm:left-8"
          >
            <p className="font-display text-lg italic leading-none">Since 2007</p>
            <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-on-ink/55">
              Invisalign provider
            </p>
          </motion.div>

          <div className="absolute -right-2 bottom-16 z-20 hidden rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-lift backdrop-blur sm:block">
            <p className="text-[0.7rem] uppercase tracking-[0.16em] text-muted">
              Artistry
            </p>
            <p className="font-display text-base italic text-ember">
              + Technology
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
