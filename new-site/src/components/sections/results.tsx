"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { BeforeAfter } from "@/components/before-after"
import { SectionHeading } from "@/components/ui/section"
import { procedures } from "@/data/procedures"
import { cn } from "@/lib/utils"

const withGalleries = procedures.filter(
  (procedure) => (procedure.gallery?.length ?? 0) > 0
)

export function Results() {
  const [activeSlug, setActiveSlug] = useState(withGalleries[1].slug)
  const [index, setIndex] = useState(0)

  const active =
    withGalleries.find((procedure) => procedure.slug === activeSlug) ??
    withGalleries[0]
  const gallery = active.gallery ?? []
  const pair = gallery[Math.min(index, gallery.length - 1)]

  const select = (slug: string) => {
    setActiveSlug(slug)
    setIndex(0)
  }

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[26rem] w-[26rem] rounded-full bg-ember/10 blur-[120px]"
        aria-hidden
      />

      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Real patients"
            title={
              <>
                Drag the handle.
                <span className="block italic text-gradient">
                  See the difference.
                </span>
              </>
            }
            lede="Every photograph below is an actual patient of the practice, with no digital enhancement other than sizing."
          />
          <Link
            href="/procedures"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium text-ember lg:pb-2"
          >
            Browse all procedures
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {withGalleries.map((procedure) => {
            const isActive = procedure.slug === active.slug
            return (
              <button
                key={procedure.slug}
                type="button"
                onClick={() => select(procedure.slug)}
                className={cn(
                  "relative rounded-full px-5 py-2.5 text-sm transition-colors",
                  isActive ? "text-ember-foreground" : "text-muted hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="results-pill"
                    className="absolute inset-0 rounded-full bg-ember"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : (
                  <span className="absolute inset-0 rounded-full border border-line" />
                )}
                <span className="relative">{procedure.name}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.slug}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {pair ? (
                <BeforeAfter
                  before={pair.before}
                  after={pair.after}
                  aspect={pair.aspect}
                  label={`${active.name} — actual patient`}
                  autoHint={index === 0}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>

          <div className="space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl">{active.headline}</h3>
            <p className="leading-relaxed text-muted">{active.summary}</p>

            <div className="flex flex-wrap gap-2">
              {active.facts.map((fact) => (
                <span
                  key={fact.label}
                  className="rounded-full border border-line px-3.5 py-1.5 text-xs text-muted"
                >
                  {fact.label}{" "}
                  <span className="font-medium text-foreground">{fact.value}</span>
                </span>
              ))}
            </div>

            {gallery.length > 1 ? (
              <div className="flex items-center gap-3 border-t border-line pt-6">
                <button
                  type="button"
                  aria-label="Previous case"
                  onClick={() =>
                    setIndex((value) => (value - 1 + gallery.length) % gallery.length)
                  }
                  className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-ember hover:text-ember"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next case"
                  onClick={() => setIndex((value) => (value + 1) % gallery.length)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-ember hover:text-ember"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="text-sm tabular-nums text-muted">
                  Case {Math.min(index, gallery.length - 1) + 1} of {gallery.length}
                </span>
              </div>
            ) : null}

            <Link
              href={`/procedures/${active.slug}`}
              className="group inline-flex items-center gap-2 text-sm font-medium text-ember"
            >
              More about {active.name.toLowerCase()}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
