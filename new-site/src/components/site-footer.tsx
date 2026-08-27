import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin, Phone } from "lucide-react"
import { navigation, officeHours, site, socialLinks } from "@/data/site"
import { procedures } from "@/data/procedures"
import { SocialIcon } from "@/components/social-icon"
import { BookingCta } from "@/components/booking/booking-cta"

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-foreground text-background">
      <div className="grain absolute inset-0 opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-ember/20 blur-[130px]"
        aria-hidden
      />

      <div className="shell relative py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="max-w-sm space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <span className="relative block h-12 w-12 overflow-hidden rounded-xl bg-background/95">
                <Image src="/logo.webp" alt="" fill sizes="48px" className="object-contain" />
              </span>
              <span className="font-display text-lg italic">Art of the Smile</span>
            </Link>
            <p className="text-sm leading-relaxed text-background/60">
              A 21st century dental office with a new approach — a synergistic
              blend of artistry and technology, in the heart of Buckhead.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-background/10 text-background/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-ember hover:text-ember-foreground"
                >
                  <SocialIcon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Explore">
            {navigation.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Procedures">
            {procedures.slice(0, 6).map((procedure) => (
              <FooterLink key={procedure.slug} href={`/procedures/${procedure.slug}`}>
                {procedure.name}
              </FooterLink>
            ))}
          </FooterColumn>

          <div className="space-y-6">
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-background/45">
              Visit
            </h3>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start gap-3 text-sm text-background/70 transition-colors hover:text-background"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
              <span>
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.region} {site.address.postalCode}
              </span>
            </a>
            <a
              href={site.phoneHref}
              className="flex items-center gap-3 text-sm text-background/70 transition-colors hover:text-background"
            >
              <Phone className="h-4 w-4 shrink-0 text-ember" />
              {site.phone}
            </a>
            <ul className="space-y-1.5 text-sm text-background/55">
              {officeHours.slice(0, 5).map((entry) => (
                <li key={entry.label} className="flex gap-4">
                  <span className="w-24 text-background/40">{entry.label}</span>
                  <span>{entry.display}</span>
                </li>
              ))}
            </ul>
            <a
              href={site.paymentUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-amber underline-offset-4 hover:underline"
            >
              Now offering online payment
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-background/10 pt-8 text-xs text-background/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Art of the Smile · Brock F. Tekin, DMD ·
            All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href={site.newPatientFormUrl} target="_blank" className="hover:text-background">
              New patient form
            </Link>
            <BookingCta variant="link">Request an appointment</BookingCta>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-5">
      <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-background/45">
        {title}
      </h3>
      <ul className="space-y-3">{children}</ul>
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-center gap-1.5 text-sm text-background/65 transition-colors hover:text-background"
      >
        <span className="h-px w-0 bg-ember transition-all duration-300 group-hover:w-4" />
        {children}
      </Link>
    </li>
  )
}
