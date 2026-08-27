import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { BeforeAfter } from "@/components/before-after"
import { CtaBand } from "@/components/sections/cta-band"
import { Testimonials } from "@/components/sections/testimonials"
import { BookingCta } from "@/components/booking/booking-cta"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { BreadcrumbSchema } from "@/components/structured-data"
import { getProcedure, procedures } from "@/data/procedures"
import { site } from "@/data/site"
import { blurProps, cn } from "@/lib/utils"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return procedures.map((procedure) => ({ slug: procedure.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const procedure = getProcedure(slug)
  if (!procedure) return {}

  return {
    title: procedure.name,
    description: procedure.summary,
    alternates: { canonical: `/procedures/${procedure.slug}` },
    openGraph: {
      title: `${procedure.name} · ${site.name}`,
      description: procedure.summary,
      images: [{ url: procedure.image }],
    },
  }
}

export default async function ProcedurePage({ params }: Props) {
  const { slug } = await params
  const procedure = getProcedure(slug)
  if (!procedure) notFound()

  const others = procedures.filter((item) => item.slug !== procedure.slug).slice(0, 3)

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Procedures", href: "/procedures" },
          { name: procedure.name, href: `/procedures/${procedure.slug}` },
        ]}
      />

      <PageHeader
        eyebrow={procedure.name}
        title={procedure.headline}
        lede={procedure.summary}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Procedures", href: "/procedures" },
          { name: procedure.name, href: `/procedures/${procedure.slug}` },
        ]}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <BookingCta size="lg" procedure={procedure.name}>
            Book a {procedure.name.toLowerCase()} consult
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
          </BookingCta>
          <div className="flex flex-wrap gap-2">
            {procedure.facts.map((fact) => (
              <span
                key={fact.label}
                className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-xs text-muted backdrop-blur"
              >
                {fact.label}{" "}
                <span className="font-medium text-foreground">{fact.value}</span>
              </span>
            ))}
          </div>
        </div>
      </PageHeader>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <Reveal direction="right">
            <div
              className={cn(
                "relative aspect-4/3 overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-line",
                procedure.imageFit === "contain" &&
                  "bg-gradient-to-br from-amber/18 via-background-alt to-ember/12"
              )}
            >
              <Image
                src={procedure.image}
                alt={procedure.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 92vw"
                className={
                  procedure.imageFit === "contain"
                    ? "object-contain p-6"
                    : "object-cover"
                }
                preload
                {...blurProps(procedure.image)}
              />
            </div>

            {procedure.highlights?.length ? (
              <ul className="mt-8 grid gap-3">
                {procedure.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ember/12 text-ember">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-muted">{highlight}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </Reveal>

          <Stagger className="space-y-10">
            {procedure.sections.map((section) => (
              <StaggerItem key={section.title}>
                <article className="border-t border-line pt-7">
                  <h2 className="font-display text-2xl">{section.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted">{section.body}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {procedure.gallery?.length ? (
        <section className="bg-background-alt py-16 sm:py-20 lg:py-24">
          <div className="shell">
            <Reveal className="max-w-2xl space-y-4">
              <h2 className="text-3xl sm:text-4xl">
                {procedure.name}
                <span className="italic text-gradient"> results</span>
              </h2>
              <p className="text-muted">
                Actual patients of Art of the Smile. Drag each handle to compare.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              {procedure.gallery.map((pair, index) => (
                <Reveal key={pair.before} delay={(index % 2) * 0.1}>
                  <BeforeAfter
                    before={pair.before}
                    after={pair.after}
                    aspect={pair.aspect}
                    label={`${procedure.name} — case ${index + 1}`}
                    autoHint={index === 0}
                    sizes="(min-width: 1024px) 46vw, 92vw"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {procedure.singleComparison ? (
        <section className="bg-background-alt py-16 sm:py-20">
          <div className="shell">
            <Reveal className="mx-auto max-w-3xl">
              <figure>
                <div
                  className="relative overflow-hidden rounded-[2rem] shadow-lift ring-1 ring-line"
                  style={{ aspectRatio: procedure.singleComparison.aspect }}
                >
                  <Image
                    src={procedure.singleComparison.src}
                    alt={procedure.singleComparison.alt}
                    fill
                    sizes="(min-width: 1024px) 60vw, 92vw"
                    className="object-cover"
                    {...blurProps(procedure.singleComparison.src)}
                  />
                </div>
                <figcaption className="mt-4 text-center text-sm text-muted">
                  {procedure.singleComparison.caption}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="py-16 sm:py-20">
        <div className="shell">
          <h2 className="font-display text-2xl">Explore other procedures</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/procedures/${item.slug}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 transition-all duration-400 hover:-translate-y-1 hover:border-ember hover:shadow-soft"
              >
                <span>
                  <span className="block font-display text-lg">{item.name}</span>
                  <span className="text-xs text-muted">{item.facts[0]?.value}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-ember" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  )
}
