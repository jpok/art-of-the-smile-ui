import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Stagger, StaggerItem } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/ui/section"
import { technology } from "@/data/technology"

export function TechnologyPreview() {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Technology"
            title={
              <>
                Everything is computerised.
                <span className="block italic text-gradient">
                  We are a paperless office.
                </span>
              </>
            }
            lede="Efficient for your maximum benefit — from digital impressions to instant chairside imaging."
          />
          <Link
            href="/technology"
            className="group inline-flex items-center gap-2 self-start text-sm font-medium text-ember lg:pb-2"
          >
            Tour the technology
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technology.slice(0, 3).map((item) => (
            <StaggerItem key={item.title} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                {item.photo ? (
                  <div className="relative aspect-16/10 overflow-hidden bg-background-alt">
                    <Image
                      src={item.photo}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                    />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="relative h-10 w-10 shrink-0">
                      <Image
                        src={item.icon}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-contain transition-transform duration-500 group-hover:scale-110"
                        unoptimized
                      />
                    </span>
                    {item.stat ? (
                      <span className="text-right">
                        <span className="block font-display text-xl text-ember">
                          {item.stat.value}
                        </span>
                        <span className="text-[0.68rem] uppercase tracking-[0.12em] text-muted">
                          {item.stat.label}
                        </span>
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-display text-lg leading-snug">{item.title}</h3>
                  <p className="line-clamp-4 text-sm leading-relaxed text-muted">
                    {item.blurb}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
