import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { ButtonLink } from "@/components/ui/button"
import { blurProps } from "@/lib/utils"

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-ember/12 blur-[120px] animate-drift" />
      </div>

      <div className="shell grid items-center gap-12 py-24 lg:grid-cols-2 lg:py-32">
        <div className="max-w-md space-y-6">
          <p className="font-display text-7xl text-ember">404</p>
          <h1 className="text-3xl sm:text-4xl">
            This page has been
            <span className="block italic text-gradient">reshaped away</span>
          </h1>
          <p className="leading-relaxed text-muted">
            The page you were looking for isn&rsquo;t here. Head back to the
            practice, or give us a call and we&rsquo;ll point you in the right
            direction.
          </p>
          <ButtonLink href="/" size="lg">
            <ArrowLeft className="h-4 w-4" />
            Back home
          </ButtonLink>
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-[2rem] shadow-lift">
          <Image
            src="/art/art-1.webp"
            alt="Sundown Across the Lake in Tuscany by Ruth Barett"
            fill
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover"
            {...blurProps("/art/art-1.webp")}
          />
        </div>
      </div>
    </section>
  )
}
