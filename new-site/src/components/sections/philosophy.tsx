import Image from "next/image"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { Eyebrow } from "@/components/ui/section"
import { blurProps } from "@/lib/utils"

const principles = [
  {
    number: "01",
    title: "Form and function, weighted equally",
    body: "Every treatment is carried out with equal attention given to how it works and how it looks. The health and appearance of your smile should be perfectly in balance.",
  },
  {
    number: "02",
    title: "A room that doesn't feel like a dental office",
    body: "Original oil paintings, soft incandescent light, fleece blankets and a TV at every chair. Gone is the old clinical feel.",
  },
  {
    number: "03",
    title: "Technology in service of comfort",
    body: "Digital scanning instead of impression trays, digital x-rays with 40% less radiation, and a fully paperless chart.",
  },
]

export function Philosophy() {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
        <Reveal direction="right" className="relative">
          <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] shadow-lift sm:aspect-4/3 lg:aspect-4/5">
            <Image
              src="/cleaning.webp"
              alt="A hygienist at Art of the Smile treating a patient"
              fill
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="object-cover"
              {...blurProps("/cleaning.webp")}
            />
          </div>

          <div className="absolute -bottom-8 -right-4 hidden w-52 overflow-hidden rounded-2xl shadow-float ring-1 ring-black/10 sm:block lg:-right-8 lg:w-60">
            <div className="relative aspect-4/3">
              <Image
                src="/art/art-6.webp"
                alt="Stacked Yellow Roses by Keith Abney"
                fill
                sizes="240px"
                className="object-cover"
                {...blurProps("/art/art-6.webp")}
              />
            </div>
            <div className="bg-surface px-4 py-3">
              <p className="text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                On the wall today
              </p>
              <p className="font-display text-sm italic">Stacked Yellow Roses</p>
            </div>
          </div>
        </Reveal>

        <div className="lg:pt-6">
          <Reveal className="space-y-6">
            <Eyebrow>The practice</Eyebrow>
            <h2 className="text-3xl leading-[1.12] sm:text-4xl lg:text-[3.1rem]">
              A synergistic blend of{" "}
              <span className="italic text-gradient">artistry</span> and{" "}
              <span className="italic text-gradient">technology</span>
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Services from basic teeth cleaning to advanced cosmetic makeovers
              are offered to accommodate any dental need — in a comfortable and
              non-intimidating environment.
            </p>
          </Reveal>

          <Stagger className="mt-12 space-y-8">
            {principles.map((principle) => (
              <StaggerItem key={principle.number}>
                <div className="group flex gap-6 border-t border-line pt-7">
                  <span className="font-display text-sm text-ember">
                    {principle.number}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl">{principle.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {principle.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
