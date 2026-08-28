"use client"

import Image from "next/image"
import { useState } from "react"
import { motion } from "motion/react"
import { GraduationCap, Quote } from "lucide-react"
import { Modal } from "@/components/ui/modal"
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/ui/section"
import { dentist, team, type TeamMember } from "@/data/team"
import { blurProps } from "@/lib/utils"

export function TeamSection() {
  const [selected, setSelected] = useState<TeamMember | null>(null)

  return (
    <section className="relative bg-background-alt py-20 sm:py-28 lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Our team"
          align="center"
          title={
            <>
              Let us change your expectation
              <span className="block italic text-gradient">of a dental visit</span>
            </>
          }
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <Reveal direction="right" className="relative">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber/20 via-surface to-ember/12 shadow-lift ring-1 ring-line">
              <Image
                src={dentist.image}
                alt={`${dentist.name}, DMD`}
                width={1000}
                height={780}
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="w-full object-cover"
                {...blurProps(dentist.image)}
              />
            </div>
            <div className="absolute -bottom-5 left-6 rounded-2xl bg-ink px-5 py-3 text-on-ink shadow-float">
              <p className="font-display text-lg italic leading-none">
                {dentist.name}
              </p>
              <p className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-on-ink/55">
                {dentist.role}
              </p>
            </div>
          </Reveal>

          <Reveal direction="left" className="space-y-7 lg:pl-4">
            <figure className="relative rounded-3xl border border-line bg-surface p-7 shadow-soft">
              <Quote className="absolute -top-4 left-7 h-8 w-8 rounded-full bg-ember p-2 text-ember-foreground" />
              <blockquote className="font-display text-xl italic leading-relaxed sm:text-2xl">
                &ldquo;{dentist.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                — Brock Tekin, D.M.D.
              </figcaption>
            </figure>

            <p className="leading-relaxed text-muted">{dentist.bio}</p>

            <ul className="grid gap-2.5">
              {dentist.credentials?.map((credential) => (
                <li key={credential} className="flex items-start gap-3 text-sm">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  {credential}
                </li>
              ))}
            </ul>

            <div className="relative h-14 w-full max-w-xs">
              <Image
                src="/degrees-cutout.webp"
                alt="The Lovett School, Tulane University and Tufts University crests"
                fill
                sizes="320px"
                className="object-contain object-left opacity-80 dark:opacity-95"
              />
            </div>
          </Reveal>
        </div>

        <Stagger className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <StaggerItem key={member.name}>
              <button
                type="button"
                onClick={() => setSelected(member)}
                className="group block w-full text-left"
              >
                <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-gradient-to-b from-background-alt to-ember/12 ring-1 ring-line">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                    {...blurProps(member.image)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-neutral-950/5 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="font-display text-xl">{member.name}</p>
                    <p className="text-[0.72rem] uppercase tracking-[0.16em] text-white/70">
                      {member.role}
                    </p>
                    <span className="mt-3 inline-block text-xs text-white/0 transition-colors duration-300 group-hover:text-amber">
                      Read bio →
                    </span>
                  </div>
                </div>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        label={selected ? `About ${selected.name}` : "Team member"}
        className="max-w-2xl"
      >
        {selected ? (
          <motion.div className="grid sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
            <div className="relative hidden aspect-4/5 bg-gradient-to-b from-background-alt to-ember/12 sm:block">
              <Image
                src={selected.image}
                alt={selected.name}
                fill
                sizes="280px"
                className="object-cover"
                {...blurProps(selected.image)}
              />
            </div>
            <div className="space-y-4 p-7 pr-12">
              <div>
                <h3 className="font-display text-2xl">{selected.name}</h3>
                <p className="text-[0.72rem] uppercase tracking-[0.16em] text-ember">
                  {selected.role}
                </p>
              </div>
              <p className="max-h-[50vh] overflow-y-auto text-sm leading-relaxed text-muted">
                {selected.bio}
              </p>
            </div>
          </motion.div>
        ) : null}
      </Modal>
    </section>
  )
}
