import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ProcedureCard } from "@/components/procedure-card"
import { Results } from "@/components/sections/results"
import { CtaBand } from "@/components/sections/cta-band"
import { Stagger, StaggerItem } from "@/components/motion/reveal"
import { BreadcrumbSchema } from "@/components/structured-data"
import { procedures } from "@/data/procedures"

export const metadata: Metadata = {
  title: "Procedures",
  description:
    "Invisalign, porcelain veneers, dental implants, all-ceramic crowns, whitening, white fillings, enamel contouring and preventive cleanings at Art of the Smile in Buckhead, Atlanta.",
  alternates: { canonical: "/procedures" },
}

export default function ProceduresPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Procedures", href: "/procedures" },
        ]}
      />

      <PageHeader
        eyebrow="Procedures"
        title="Every treatment carried out with equal attention to"
        italic="form and function"
        lede="The health and appearance of your smile should be perfectly in balance, and our careful attention to detail reflects that principle."
      />

      <section className="py-16 sm:py-20">
        <div className="shell">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {procedures.map((procedure) => (
              <StaggerItem key={procedure.slug} className="h-full">
                <ProcedureCard procedure={procedure} className="h-full" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Results />
      <CtaBand />
    </>
  )
}
