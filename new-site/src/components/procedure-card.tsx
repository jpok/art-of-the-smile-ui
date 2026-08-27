import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Procedure } from "@/data/procedures"
import { blurProps, cn } from "@/lib/utils"

export function ProcedureCard({
  procedure,
  className,
  featured = false,
}: {
  procedure: Procedure
  className?: string
  featured?: boolean
}) {
  return (
    <Link
      href={`/procedures/${procedure.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-500 hover:-translate-y-1.5 hover:border-line-strong hover:shadow-lift",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-background-alt",
          featured ? "aspect-[16/10]" : "aspect-[4/3]",
          // Cut-out subjects need a panel of their own or they float in a void.
          procedure.imageFit === "contain" &&
            "bg-gradient-to-br from-amber/18 via-background-alt to-ember/12"
        )}
      >
        <Image
          src={procedure.image}
          alt={procedure.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={cn(
            "transition-transform duration-[900ms] ease-out group-hover:scale-105",
            procedure.imageFit === "contain" ? "object-contain p-4" : "object-cover"
          )}
          {...blurProps(procedure.image)}
        />
        <span
          className={cn(
            "absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t to-transparent",
            procedure.accent === "azure" ? "from-azure/25" : "from-ember/25"
          )}
          aria-hidden
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl leading-snug transition-colors group-hover:text-ember">
            {procedure.name}
          </h3>
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-ember-foreground">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted">{procedure.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {procedure.facts.slice(0, 2).map((fact) => (
            <span
              key={fact.label}
              className="rounded-full bg-background-alt px-3 py-1 text-[0.7rem] text-muted"
            >
              {fact.label}: <span className="text-foreground">{fact.value}</span>
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
