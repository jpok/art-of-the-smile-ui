import type { Metadata } from "next"
import Image from "next/image"
import { PageHeader } from "@/components/page-header"
import { CtaBand } from "@/components/sections/cta-band"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { Eyebrow } from "@/components/ui/section"
import { BreadcrumbSchema } from "@/components/structured-data"
import { products, technology } from "@/data/technology"
import { blurProps } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Intra-oral digital scanning, ISolite isolation, digital x-rays with 40% less radiation and a fully paperless chart — the technology behind Art of the Smile in Buckhead, Atlanta.",
  alternates: { canonical: "/technology" },
}

export default function TechnologyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Technology", href: "/technology" },
        ]}
      />

      <PageHeader
        eyebrow="Technology"
        title="Everything here is computerised and efficient."
        italic="We are a paperless office."
        lede="Incredible accuracy combined with patient comfort is paramount — from the moment we scan your teeth to the moment the images appear on the screen beside you."
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <Stagger className="grid gap-6 lg:grid-cols-2">
            {technology.map((item, index) => (
              <StaggerItem
                key={item.title}
                className={index === 0 ? "lg:col-span-2" : undefined}
              >
                <article
                  className={`group grid h-full overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-500 hover:shadow-lift ${
                    index === 0 && item.photo
                      ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
                      : ""
                  }`}
                >
                  {item.photo ? (
                    <div
                      className={`relative overflow-hidden bg-background-alt ${
                        index === 0 ? "aspect-16/10 lg:aspect-auto lg:min-h-[22rem]" : "aspect-16/9"
                      }`}
                    >
                      <Image
                        src={item.photo}
                        alt={item.title}
                        fill
                        sizes="(min-width: 1024px) 45vw, 92vw"
                        className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                        {...blurProps(item.photo)}
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-col gap-5 p-7 sm:p-9">
                    <div className="flex items-start justify-between gap-6">
                      <span className="relative h-11 w-11 shrink-0">
                        <Image
                          src={item.icon}
                          alt=""
                          fill
                          sizes="44px"
                          className="object-contain transition-transform duration-700 group-hover:rotate-6 group-hover:scale-110"
                          unoptimized
                        />
                      </span>
                      {item.logo ? (
                        <span className="relative h-9 w-24 shrink-0 opacity-70">
                          <Image
                            src={item.logo}
                            alt={item.logoAlt ?? ""}
                            fill
                            sizes="96px"
                            // Both partner marks are dark-on-transparent, so they
                            // vanish on the dark theme; invert and restore the hue.
                            className="object-contain dark:invert dark:hue-rotate-180"
                          />
                        </span>
                      ) : null}
                    </div>

                    <h2 className="font-display text-2xl leading-snug">{item.title}</h2>
                    <p className="leading-relaxed text-muted">{item.blurb}</p>

                    {item.stat ? (
                      <p className="mt-auto flex items-baseline gap-3 border-t border-line pt-5">
                        <span className="font-display text-3xl text-ember">
                          {item.stat.value}
                        </span>
                        <span className="text-xs uppercase tracking-[0.14em] text-muted">
                          {item.stat.label}
                        </span>
                      </p>
                    ) : null}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-background-alt py-16 sm:py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal className="space-y-5">
            <Eyebrow>At the front desk</Eyebrow>
            <h2 className="text-3xl leading-tight sm:text-4xl">
              Products we actually
              <span className="block italic text-gradient">stand behind</span>
            </h2>
            <p className="leading-relaxed text-muted">
              We offer dental products that are safe, effective and affordable.
              Check out our current selection, and feel free to contact us for
              more information on any product.
            </p>
          </Reveal>

          <Stagger className="divide-y divide-[var(--border)] border-y border-line">
            {products.map((product) => (
              <StaggerItem key={product.name}>
                <div className="flex flex-col gap-1.5 py-6 sm:flex-row sm:items-baseline sm:gap-8">
                  <h3 className="min-w-64 font-display text-lg text-ember">
                    {product.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {product.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
