import type { Metadata } from "next"
import { AlertTriangle, Car, Clock, ExternalLink, MapPin, Phone } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { CtaBand } from "@/components/sections/cta-band"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { Eyebrow } from "@/components/ui/section"
import { ButtonLink } from "@/components/ui/button"
import { BreadcrumbSchema } from "@/components/structured-data"
import { directions, officeHours, site } from "@/data/site"
import { OpenStatus } from "@/components/open-status"

export const metadata: Metadata = {
  title: "Location & Hours",
  description:
    "Art of the Smile is at 3280 Howell Mill Rd NW, Suite 112, in the heart of Buckhead, Atlanta. Hours, parking and directions.",
  alternates: { canonical: "/our-location" },
}

export default function OurLocationPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Location", href: "/our-location" },
        ]}
      />

      <PageHeader
        eyebrow="Find us"
        title="Conveniently located in the"
        italic="heart of Buckhead"
        lede={
          <>
            {site.address.street} · {site.address.locality}, {site.address.region}{" "}
            {site.address.postalCode}
          </>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href={site.mapsUrl} target="_blank" size="lg">
            <MapPin className="h-4 w-4" />
            Open in Google Maps
          </ButtonLink>
          <ButtonLink href={site.phoneHref} variant="outline" size="lg">
            <Phone className="h-4 w-4" />
            {site.phone}
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="py-14 sm:py-20">
        <div className="shell">
          <Reveal className="overflow-hidden rounded-[2rem] border border-line shadow-lift">
            <iframe
              src={site.mapEmbedUrl}
              title="Map to Art of the Smile, 3280 Howell Mill Road, Atlanta"
              className="h-[26rem] w-full sm:h-[30rem]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <Reveal className="space-y-6">
              <Eyebrow>Hours</Eyebrow>
              <OpenStatus />
              <ul className="divide-y divide-[var(--border)] border-y border-line">
                {officeHours.map((entry) => (
                  <li
                    key={entry.label}
                    className="flex items-baseline justify-between gap-6 py-3.5 text-sm"
                  >
                    <span
                      className={
                        entry.open ? "text-foreground" : "text-muted/70"
                      }
                    >
                      {entry.label}
                    </span>
                    <span
                      className={
                        entry.open ? "tabular-nums text-muted" : "text-muted/70"
                      }
                    >
                      {entry.display}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="flex items-center gap-2 text-sm text-muted">
                <Clock className="h-4 w-4 text-ember" />
                Eastern time · {site.address.neighborhood}
              </p>
            </Reveal>

            <div className="space-y-6">
              <Reveal>
                <Eyebrow>Getting here</Eyebrow>
              </Reveal>

              <Stagger className="space-y-4">
                {directions.map((direction) => (
                  <StaggerItem key={direction.title}>
                    <article className="rounded-3xl border border-line bg-surface p-6 sm:p-7">
                      <h2 className="flex items-center gap-2.5 font-display text-xl">
                        <Car className="h-4.5 w-4.5 text-ember" />
                        {direction.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {direction.body}
                      </p>
                      {direction.warning ? (
                        <p className="mt-4 flex items-start gap-2.5 rounded-2xl bg-ember/8 p-4 text-sm text-ember-strong">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                          {direction.warning}
                        </p>
                      ) : null}
                    </article>
                  </StaggerItem>
                ))}
              </Stagger>

              <Reveal>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-ember"
                >
                  3280 Howell Mill Road, the Northwest Medical Center
                  <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
