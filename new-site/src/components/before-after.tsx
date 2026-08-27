"use client"

import Image from "next/image"
import { useCallback, useEffect, useId, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { MoveHorizontal } from "lucide-react"
import { blurProps, cn } from "@/lib/utils"

type Props = {
  before: string
  after: string
  aspect: number
  label?: string
  className?: string
  sizes?: string
  /** Nudges the handle on first view so it reads as draggable without instruction. */
  autoHint?: boolean
}

export function BeforeAfter({
  before,
  after,
  aspect,
  label,
  className,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  autoHint = true,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(52)
  const [dragging, setDragging] = useState(false)
  const [hinted, setHinted] = useState(!autoHint)
  const reduced = useReducedMotion()
  const labelId = useId()

  const updateFromClientX = useCallback((clientX: number) => {
    const element = containerRef.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }, [])

  useEffect(() => {
    if (!dragging) return

    const onMove = (event: PointerEvent) => {
      event.preventDefault()
      updateFromClientX(event.clientX)
    }
    const onUp = () => setDragging(false)

    window.addEventListener("pointermove", onMove, { passive: false })
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
    }
  }, [dragging, updateFromClientX])

  // A one-time sweep the first time the comparison scrolls into view.
  useEffect(() => {
    if (hinted || reduced) return
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setHinted(true)
        observer.disconnect()
        const steps = [52, 74, 34, 52]
        steps.forEach((value, index) => {
          window.setTimeout(() => setPosition(value), 420 + index * 520)
        })
      },
      { threshold: 0.5 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [hinted, reduced])

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.shiftKey ? 10 : 4
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      setPosition((value) => Math.max(0, value - step))
    }
    if (event.key === "ArrowRight") {
      event.preventDefault()
      setPosition((value) => Math.min(100, value + step))
    }
    if (event.key === "Home") setPosition(0)
    if (event.key === "End") setPosition(100)
  }

  return (
    <figure className={cn("group/ba select-none", className)}>
      <div
        ref={containerRef}
        className={cn(
          "relative w-full overflow-hidden rounded-3xl bg-background-alt shadow-lift ring-1 ring-line",
          dragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ aspectRatio: aspect }}
        onPointerDown={(event) => {
          event.preventDefault()
          setHinted(true)
          setDragging(true)
          updateFromClientX(event.clientX)
        }}
      >
        <Image
          src={after}
          alt={label ? `${label} — after treatment` : "After treatment"}
          fill
          sizes={sizes}
          className="object-cover"
          {...blurProps(after)}
        />

        <div
          className="absolute inset-0 will-change-[clip-path]"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={before}
            alt={label ? `${label} — before treatment` : "Before treatment"}
            fill
            sizes={sizes}
            className="object-cover"
            {...blurProps(before)}
          />
        </div>

        <span
          className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm transition-opacity duration-300"
          style={{ opacity: position > 14 ? 1 : 0 }}
        >
          Before
        </span>
        <span
          className="pointer-events-none absolute right-4 top-4 rounded-full bg-ember/85 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-opacity duration-300"
          style={{ opacity: position < 86 ? 1 : 0 }}
        >
          After
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-white/90 shadow-[0_0_18px_rgba(0,0,0,0.45)]"
          style={{ left: `${position}%` }}
        />

        <motion.button
          type="button"
          aria-label={label ? `${label} before and after slider` : "Before and after slider"}
          aria-describedby={labelId}
          aria-valuenow={Math.round(position)}
          aria-valuemin={0}
          aria-valuemax={100}
          role="slider"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={(event) => {
            event.stopPropagation()
            event.preventDefault()
            setHinted(true)
            setDragging(true)
          }}
          animate={{ scale: dragging ? 1.12 : 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className="absolute top-1/2 z-10 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-neutral-900 shadow-float ring-1 ring-black/10 transition-colors hover:bg-white"
          style={{ left: `${position}%` }}
        >
          <MoveHorizontal className="h-4.5 w-4.5" strokeWidth={2} />
        </motion.button>
      </div>

      <figcaption
        id={labelId}
        className="mt-3 flex items-center justify-between gap-4 text-xs text-muted"
      >
        <span>{label ?? "Actual patient of Art of the Smile"}</span>
        <span className="hidden sm:inline">Drag or use ← → to compare</span>
      </figcaption>
    </figure>
  )
}
