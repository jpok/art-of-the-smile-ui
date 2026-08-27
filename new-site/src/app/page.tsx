import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Hero } from "@/components/sections/hero"
import { TrustMarquee } from "@/components/sections/marquee"
import { Philosophy } from "@/components/sections/philosophy"
import { Results } from "@/components/sections/results"
import { TeamSection } from "@/components/sections/team"
import { TechnologyPreview } from "@/components/sections/technology-preview"
import { OfficePreview } from "@/components/sections/office-preview"
import { Testimonials } from "@/components/sections/testimonials"
import { CtaBand } from "@/components/sections/cta-band"
import { ProcedureCard } from "@/components/procedure-card"
import { SectionHeading } from "@/components/ui/section"
import { Stagger, StaggerItem } from "@/components/motion/reveal"
import { procedures } from "@/data/procedures"

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <Philosophy />

      <section className="py-20 sm:py-28 lg:py-32">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Procedures"
              title={
                <>
                  Equal attention given to
                  <span className="block italic text-gradient">form and function</span>
                </>
              }
              lede="From a routine cleaning to a full cosmetic makeover — every treatment is planned around the smile you want to keep."
            />
            <Link
              href="/procedures"
              className="group inline-flex items-center gap-2 self-start text-sm font-medium text-ember lg:pb-2"
            >
              All procedures
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {procedures.slice(0, 6).map((procedure) => (
              <StaggerItem key={procedure.slug} className="h-full">
                <ProcedureCard procedure={procedure} className="h-full" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Results />
      <TeamSection />
      <TechnologyPreview />
      <OfficePreview />
      <Testimonials />
      <CtaBand />
    </>
  )
}
