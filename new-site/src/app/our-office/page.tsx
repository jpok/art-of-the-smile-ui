import type { Metadata } from "next"
import Image from "next/image"
import { Check, Sparkles } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { ArtGallery } from "@/components/art-gallery"
import { Testimonials } from "@/components/sections/testimonials"
import { CtaBand } from "@/components/sections/cta-band"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { SectionHeading, Eyebrow } from "@/components/ui/section"
import { BreadcrumbSchema } from "@/components/structured-data"
import { amenities, officePhotos } from "@/data/office"
import { site } from "@/data/site"
import { blurProps } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Our Office",
  description:
    "Original artwork, Tempur-Pedic neck pillows, a TV at every chair and hundreds of movies. Take a virtual tour of Art of the Smile in Buckhead, Atlanta.",
  alternates: { canonical: "/our-office" },
}

export default function OurOfficePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Our Office", href: "/our-office" },
        ]}
      />

      <PageHeader
        eyebrow="Our office"
        title="A dental experience that is so much"
        italic="more than you'd expect"
        lede="Gone is the old clinical dental office feel. Step inside and you'll see how hard we work to change your expectation of a dental visit."
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Art gallery"
            title={
              <>
                Original work on every wall,
                <span className="block italic text-gradient">by local artists</span>
              </>
            }
            lede="Ruth Barett, Jeff Lange and Keith Abney hang throughout the practice. Select any piece to view it full size."
          />

          <div className="mt-12">
            <ArtGallery />
          </div>
        </div>
      </section>

      <section className="bg-background-alt py-16 sm:py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal className="space-y-7">
            <Eyebrow>Amenities</Eyebrow>
            <h2 className="text-3xl leading-tight sm:text-4xl">
              Everything you need to
              <span className="block italic text-gradient">forget where you are</span>
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {amenities.map((amenity) => (
                <li key={amenity} className="flex items-start gap-2.5 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  <span className="text-muted">{amenity}</span>
                </li>
              ))}
            </ul>
            <p className="rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
              We believe in creating a comfortable environment that you will look
              forward to spending time in. If there&rsquo;s anything you need to
              make you feel more at home, don&rsquo;t hesitate to ask — we will do
              whatever it takes to put you at ease.
            </p>
          </Reveal>

          <Reveal direction="left" className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <Sparkles className="h-4 w-4 text-ember" />
              Virtual office tour
            </div>
            <div className="overflow-hidden rounded-3xl border border-line shadow-lift">
              <iframe
                src={site.tourEmbedUrl}
                title="Virtual tour of the Art of the Smile office"
                className="aspect-4/3 w-full"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <figure className="rounded-2xl border border-line bg-surface p-6">
              <blockquote className="font-display text-lg italic leading-relaxed">
                &ldquo;I now look forward to having my dental needs taken care of
                in such a serene setting.&rdquo;
              </blockquote>
              <figcaption className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">
                JB, patient
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Inside"
            title={
              <>
                Treatment rooms, waiting room,
                <span className="block italic text-gradient">and the view outside</span>
              </>
            }
          />

          <Stagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {officePhotos.map((photo) => (
              <StaggerItem key={photo}>
                <div className="group relative aspect-square overflow-hidden rounded-2xl bg-background-alt ring-1 ring-line">
                  <Image
                    src={photo}
                    alt="Inside the Art of the Smile office"
                    fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw"
                    className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-110"
                    {...blurProps(photo)}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Testimonials />
      <CtaBand />
    </>
  )
}
