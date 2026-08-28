"use client"

import { motion, useReducedMotion, type Variants } from "motion/react"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type Direction = "up" | "down" | "left" | "right" | "none"

const offsets: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 28 },
  down: { x: 0, y: -28 },
  left: { x: 32, y: 0 },
  right: { x: -32, y: 0 },
  none: { x: 0, y: 0 },
}

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  as = "div",
  amount = 0.25,
}: {
  children: ReactNode
  className?: string
  delay?: number
  direction?: Direction
  as?: "div" | "section" | "li" | "span" | "article"
  amount?: number
}) {
  const reduced = useReducedMotion()
  const offset = reduced ? offsets.none : offsets[direction]
  const Component = motion[as]

  return (
    <Component
      className={className}
      initial={{ opacity: 0, ...offset, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{
        duration: reduced ? 0 : 0.75,
        delay: reduced ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </Component>
  )
}

const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

const staggerChild: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

export function Stagger({
  children,
  className,
  amount = 0.2,
}: {
  children: ReactNode
  className?: string
  amount?: number
}) {
  return (
    <motion.div
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <motion.div variants={staggerChild} className={className}>
      {children}
    </motion.div>
  )
}

/**
 * Splits a headline into words so each one can rise into place. Used sparingly —
 * only the hero and section leads — to keep the effect feeling deliberate.
 */
export function WordReveal({
  text,
  className,
  delay = 0,
  emphasis,
}: {
  text: string
  className?: string
  delay?: number
  /** "all", or the specific words to render in the italic gradient treatment. */
  emphasis?: "all" | string[]
}) {
  const reduced = useReducedMotion()
  const words = text.split(" ")

  const isEmphasized = (word: string) =>
    emphasis === "all" ||
    (Array.isArray(emphasis) &&
      emphasis.includes(word.replace(/[^\p{L}\p{N}'’-]/gu, "")))

  return (
    <span className={cn("inline-block", className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
        >
          <motion.span
            className={cn(
              "inline-block",
              isEmphasized(word) && "italic text-gradient"
            )}
            initial={{ y: reduced ? 0 : "110%", opacity: reduced ? 1 : 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: reduced ? 0 : 0.9,
              delay: reduced ? 0 : delay + index * 0.055,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
