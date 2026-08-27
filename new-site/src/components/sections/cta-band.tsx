import Image from "next/image"
import { ArrowRight, FileText, Phone } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { ButtonLink } from "@/components/ui/button"
import { BookingCta } from "@/components/booking/booking-cta"
import { site } from "@/data/site"
import { blurProps } from "@/lib/utils"

export function CtaBand() {
  return (
    <section className="shell py-20 sm:py-24">
      <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-background-alt ring-1 ring-line">
        <div className="absolute inset-0 opacity-[0.14] dark:opacity-[0.07]" aria-hidden>
          <Image
            src="/art/art-5.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            {...blurProps("/art/art-5.webp")}
          />
        </div>
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-ember/25 blur-[110px]"
          aria-hidden
        />

        <div className="relative grid gap-8 p-9 sm:p-14 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16">
          <div className="space-y-5">
            <h2 className="text-3xl leading-[1.12] sm:text-4xl lg:text-[3rem]">
              Ready when you are.
              <span className="block italic text-gradient">
                Let&rsquo;s get you booked.
              </span>
            </h2>
            <p className="max-w-lg leading-relaxed text-muted">
              Send a request online and we&rsquo;ll call to confirm, or reach us
              directly. New patients — grab the intake form ahead of time, or
              fill it in when you arrive.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <BookingCta size="lg" className="w-full">
              Book online
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
            </BookingCta>
            <ButtonLink href={site.phoneHref} variant="outline" size="lg" className="w-full">
              <Phone className="h-4 w-4" />
              {site.phone}
            </ButtonLink>
            <a
              href={site.newPatientFormUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 text-sm text-muted underline-offset-4 transition-colors hover:text-ember hover:underline"
            >
              <FileText className="h-3.5 w-3.5" />
              New patient form (PDF)
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
