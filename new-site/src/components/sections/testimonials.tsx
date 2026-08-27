"use client"

import { useCallback, useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { testimonials } from "@/data/testimonials"
import { Eyebrow } from "@/components/ui/section"
import { cn } from "@/lib/utils"

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", duration: 32 },
    [Autoplay({ delay: 7200, stopOnInteraction: true })]
  )
  const [selected, setSelected] = useState(0)

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on("select", onSelect).on("reInit", onSelect)
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <section className="relative overflow-hidden bg-foreground py-20 text-background sm:py-28">
      <div className="grain absolute inset-0 opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-ember/20 blur-[140px]"
        aria-hidden
      />

      <div className="shell relative">
        <div className="flex flex-col items-center gap-5 text-center">
          <Eyebrow className="text-background/50">In their words</Eyebrow>
          <h2 className="max-w-2xl text-3xl leading-tight sm:text-4xl lg:text-[3rem]">
            Patients who changed their mind
            <span className="block italic text-amber">about the dentist</span>
          </h2>
        </div>

        <div className="mt-14 overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.reviewer}
                className="min-w-0 flex-[0_0_100%] px-1 sm:px-6 lg:flex-[0_0_72%]"
              >
                <div className="flex h-full flex-col gap-6 rounded-4xl border border-background/10 bg-background/5 p-8 backdrop-blur-sm sm:p-10">
                  <Quote className="h-8 w-8 text-ember" />
                  <blockquote className="font-display text-lg leading-relaxed text-background/85 sm:text-xl">
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 pt-2">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-ember/15 font-display text-sm text-amber">
                      {testimonial.reviewer.slice(0, 2)}
                    </span>
                    <span className="text-sm text-background/60">
                      {testimonial.reviewer}
                      <span className="block text-xs text-background/35">
                        Patient of Art of the Smile
                      </span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => emblaApi?.scrollPrev()}
            className="grid h-11 w-11 place-items-center rounded-full border border-background/20 text-background/70 transition-colors hover:border-ember hover:text-ember"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.reviewer}
                type="button"
                aria-label={`Go to testimonial ${index + 1}`}
                onClick={() => emblaApi?.scrollTo(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-400",
                  index === selected
                    ? "w-8 bg-ember"
                    : "w-1.5 bg-background/25 hover:bg-background/50"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => emblaApi?.scrollNext()}
            className="grid h-11 w-11 place-items-center rounded-full border border-background/20 text-background/70 transition-colors hover:border-ember hover:text-ember"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
