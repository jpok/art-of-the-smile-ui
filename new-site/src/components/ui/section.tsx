import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/motion/reveal"

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted",
        className
      )}
    >
      <span className="h-px w-8 bg-ember" aria-hidden />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className,
  children,
}: {
  eyebrow?: string
  title: ReactNode
  lede?: ReactNode
  align?: "left" | "center"
  className?: string
  children?: ReactNode
}) {
  return (
    <Reveal
      className={cn(
        "flex max-w-3xl flex-col gap-5",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-3xl leading-[1.1] sm:text-4xl lg:text-[3.1rem]">
        {title}
      </h2>
      {lede ? (
        <p className="text-base leading-relaxed text-muted sm:text-lg">{lede}</p>
      ) : null}
      {children}
    </Reveal>
  )
}

export function Section({
  children,
  className,
  id,
  tone = "default",
}: {
  children: ReactNode
  className?: string
  id?: string
  tone?: "default" | "alt" | "ink"
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-28 lg:py-32",
        tone === "alt" && "bg-background-alt",
        tone === "ink" && "bg-foreground text-background",
        className
      )}
    >
      {children}
    </section>
  )
}
