import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Eyebrow } from "@/components/ui/section"
import { amenities, artwork } from "@/data/office"
import { blurProps } from "@/lib/utils"

export function OfficePreview() {
  return (
    <section className="relative overflow-hidden bg-background-alt py-20 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
          <Reveal className="space-y-6">
            <Eyebrow>The office</Eyebrow>
            <h2 className="text-3xl leading-[1.12] sm:text-4xl lg:text-[3.1rem]">
              A dental practice that
              <span className="block italic text-gradient">doubles as a gallery</span>
            </h2>
            <p className="leading-relaxed text-muted">
              We believe in creating a comfortable environment that you will look
              forward to spending time in. If there&rsquo;s anything you need to
              feel more at home, don&rsquo;t hesitate to ask.
            </p>

            <ul className="grid gap-x-6 gap-y-2.5 pt-2 sm:grid-cols-2">
              {amenities.slice(0, 6).map((amenity) => (
                <li key={amenity} className="flex items-start gap-2.5 text-sm text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  {amenity}
                </li>
              ))}
            </ul>

            <Link
              href="/our-office"
              className="group inline-flex items-center gap-2 pt-2 text-sm font-medium text-ember"
            >
              Take the virtual tour
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal direction="left" className="grid grid-cols-2 gap-4 sm:gap-5">
            {artwork.slice(0, 4).map((piece, index) => (
              <Link
                key={piece.src}
                href="/our-office"
                className={`group relative overflow-hidden rounded-2xl shadow-soft ring-1 ring-line ${
                  index % 3 === 0 ? "aspect-4/5" : "aspect-square"
                } ${index === 1 ? "mt-8" : ""} ${index === 3 ? "-mt-8" : ""}`}
              >
                <Image
                  src={piece.src}
                  alt={`${piece.title} by ${piece.artist}`}
                  fill
                  sizes="(min-width: 1024px) 26vw, 45vw"
                  className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105"
                  {...blurProps(piece.src)}
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950/80 to-transparent p-4 pt-10 text-[0.7rem] italic text-white/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {piece.title}
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
