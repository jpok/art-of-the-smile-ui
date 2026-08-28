import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Reveal, WordReveal } from "@/components/motion/reveal"
import { Eyebrow } from "@/components/ui/section"
import type { ReactNode } from "react"

export function PageHeader({
  eyebrow,
  title,
  italic,
  lede,
  breadcrumbs,
  children,
}: {
  eyebrow: string
  title: string
  italic?: string
  lede?: ReactNode
  breadcrumbs?: { name: string; href: string }[]
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-24 -top-32 h-[26rem] w-[26rem] rounded-full bg-ember/12 blur-[120px] animate-drift" />
        <div className="absolute -right-20 top-0 h-[22rem] w-[22rem] rounded-full bg-amber/15 blur-[110px] animate-drift [animation-delay:-7s]" />
      </div>
      <div className="grain pointer-events-none absolute inset-0 -z-10" aria-hidden />

      <div className="shell py-14 sm:py-20 lg:py-24">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {index > 0 ? <ChevronRight className="h-3 w-3 opacity-50" /> : null}
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-foreground">{crumb.name}</span>
                  ) : (
                    <Link href={crumb.href} className="transition-colors hover:text-ember">
                      {crumb.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <Eyebrow>{eyebrow}</Eyebrow>

        <h1 className="mt-5 max-w-4xl text-[2.3rem] leading-[1.06] sm:text-[3.1rem] lg:text-[3.8rem]">
          <WordReveal text={title} delay={0.05} />
          {italic ? (
            <span className="block">
              <WordReveal text={italic} delay={0.28} emphasis="all" />
            </span>
          ) : null}
        </h1>

        {lede ? (
          <Reveal delay={0.15} className="mt-6 max-w-2xl">
            <p className="text-base leading-relaxed text-muted sm:text-lg">{lede}</p>
          </Reveal>
        ) : null}

        {children ? <Reveal delay={0.2} className="mt-9">{children}</Reveal> : null}
      </div>
    </section>
  )
}
