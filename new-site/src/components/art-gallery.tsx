"use client"

import Image from "next/image"
import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeft, ChevronRight, Expand } from "lucide-react"
import { Modal } from "@/components/ui/modal"
import { artwork } from "@/data/office"
import { blurProps } from "@/lib/utils"

export function ArtGallery() {
  const [index, setIndex] = useState<number | null>(null)

  const go = useCallback(
    (delta: number) =>
      setIndex((current) =>
        current === null
          ? current
          : (current + delta + artwork.length) % artwork.length
      ),
    []
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1)
      if (event.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, go])

  const active = index === null ? null : artwork[index]

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {artwork.map((piece, position) => (
          <motion.button
            key={piece.src}
            type="button"
            onClick={() => setIndex(position)}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: (position % 3) * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-background-alt shadow-soft ring-1 ring-line transition-shadow duration-500 hover:shadow-lift"
          >
            <div className="relative" style={{ aspectRatio: piece.aspect }}>
              <Image
                src={piece.src}
                alt={`${piece.title} by ${piece.artist}`}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                {...blurProps(piece.src)}
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-neutral-950/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-left opacity-0 transition-all duration-500 group-hover:opacity-100">
              <span className="text-white">
                <span className="block font-display text-lg italic leading-tight">
                  {piece.title}
                </span>
                <span className="text-xs text-white/65">{piece.artist}</span>
              </span>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur">
                <Expand className="h-4 w-4" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <Modal
        open={active !== null}
        onClose={() => setIndex(null)}
        label={active ? `${active.title} by ${active.artist}` : "Artwork"}
        variant="bare"
        className="max-w-5xl"
      >
        {active ? (
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.src}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.3 }}
                className="relative mx-auto max-h-[76vh] w-fit overflow-hidden rounded-3xl bg-neutral-900 shadow-float"
              >
                <Image
                  src={active.src}
                  alt={`${active.title} by ${active.artist}`}
                  width={1400}
                  height={Math.round(1400 / active.aspect)}
                  sizes="90vw"
                  className="max-h-[76vh] w-auto object-contain"
                  {...blurProps(active.src)}
                />
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 flex items-center justify-center gap-5 text-white">
              <button
                type="button"
                aria-label="Previous artwork"
                onClick={() => go(-1)}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white/25"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <p className="text-center">
                <span className="block font-display text-lg italic">
                  {active.title}
                </span>
                <span className="text-xs text-white/60">by {active.artist}</span>
              </p>
              <button
                type="button"
                aria-label="Next artwork"
                onClick={() => go(1)}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white/25"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  )
}
