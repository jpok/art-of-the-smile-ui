"use client"

import { useMemo, useRef, useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react"
import { motion } from "motion/react"
import { Modal } from "@/components/ui/modal"
import { Button } from "@/components/ui/button"
import { officeHours, site } from "@/data/site"
import { procedures } from "@/data/procedures"
import { cn } from "@/lib/utils"

const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_m706kjo",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_14m64ey",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "user_2BbvsyWgj5hfnIXahvEpw",
}

const timeSlots = (() => {
  const slots: string[] = []
  for (let minutes = 8 * 60; minutes <= 15.5 * 60; minutes += 30) {
    const hour = Math.floor(minutes / 60)
    const minute = minutes % 60
    const suffix = hour >= 12 ? "pm" : "am"
    const display = hour > 12 ? hour - 12 : hour
    slots.push(`${display}:${String(minute).padStart(2, "0")}${suffix}`)
  }
  return slots
})()

const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 10)
  if (digits.length < 4) return digits
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

const todayISO = () => new Date().toISOString().slice(0, 10)

type Status = "idle" | "sending" | "sent" | "error"

export function BookingDialog({
  open,
  onClose,
  procedure,
}: {
  open: boolean
  onClose: () => void
  procedure?: string
}) {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>("idle")
  const [phone, setPhone] = useState("")
  const [selectedProcedure, setSelectedProcedure] = useState(procedure ?? "")
  const [isNewPatient, setIsNewPatient] = useState(false)
  const [sameAsPatient, setSameAsPatient] = useState(true)

  const options = useMemo(
    () => [...procedures.map((item) => item.name), "Something else"],
    []
  )

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formRef.current) return
    setStatus("sending")

    try {
      const emailjs = (await import("@emailjs/browser")).default
      await emailjs.sendForm(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        formRef.current,
        EMAILJS.publicKey
      )
      setStatus("sent")
      formRef.current.reset()
      setPhone("")
    } catch {
      setStatus("error")
    }
  }

  return (
    <Modal open={open} onClose={onClose} label="Request an appointment" className="max-w-5xl">
      <div className="grid max-h-[92vh] grid-cols-1 overflow-y-auto lg:max-h-[88vh] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <aside className="relative hidden flex-col justify-between gap-10 bg-foreground p-9 text-background lg:flex">
          <div className="grain absolute inset-0 opacity-40" aria-hidden />
          <div className="relative space-y-6">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-background/55">
              Art of the Smile
            </p>
            <h2 className="font-display text-[2.1rem] leading-[1.12] text-background">
              Let&rsquo;s find a time that
              <span className="block italic text-amber">works for you.</span>
            </h2>
            <p className="text-sm leading-relaxed text-background/65">
              Send us a request and a member of the team will confirm your
              appointment by phone. Prefer to talk it through? Call us directly.
            </p>
          </div>

          <div className="relative space-y-5 text-sm">
            <a
              href={site.phoneHref}
              className="group flex items-center gap-3 text-background transition-colors hover:text-amber"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-background/10">
                <Phone className="h-4 w-4" />
              </span>
              {site.phone}
            </a>
            <div className="flex items-start gap-3 text-background/70">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-background/10">
                <MapPin className="h-4 w-4" />
              </span>
              <span>
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.region}{" "}
                {site.address.postalCode}
              </span>
            </div>
            <div className="flex items-start gap-3 text-background/70">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-background/10">
                <Clock className="h-4 w-4" />
              </span>
              <ul className="space-y-1">
                {officeHours.slice(0, 5).map((entry) => (
                  <li key={entry.label} className="flex gap-3">
                    <span className="w-24 text-background/50">{entry.label}</span>
                    <span>{entry.display}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="relative flex items-center gap-2 text-xs text-background/45">
            <ShieldCheck className="h-3.5 w-3.5" />
            We never share your information.
          </p>
        </aside>

        <div className="p-6 sm:p-9">
          {status === "sent" ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex min-h-[26rem] flex-col items-center justify-center gap-5 text-center"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-ember/10 text-ember">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <h3 className="font-display text-3xl">Request received</h3>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                Thank you. Someone from the practice will call you shortly to
                confirm the details. If you need us sooner, we&rsquo;re at{" "}
                <a href={site.phoneHref} className="text-ember underline underline-offset-4">
                  {site.phone}
                </a>
                .
              </p>
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            </motion.div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <header className="space-y-1.5 pr-12">
                <h2 className="font-display text-2xl sm:text-3xl">
                  Request an appointment
                </h2>
                <p className="text-sm text-muted">
                  Takes about a minute. Required fields are marked.
                </p>
              </header>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name" required>
                  <input name="name" required autoComplete="name" className={inputClass} />
                </Field>
                <Field label="Email" required>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputClass}
                  />
                </Field>
                <Field label="Phone" required>
                  <input
                    name="phone"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(formatPhone(event.target.value))}
                    placeholder="(404) 555-0123"
                    className={inputClass}
                  />
                </Field>
                <Field label="Preferred procedure" required>
                  <select
                    name="procedure selected"
                    required
                    value={selectedProcedure}
                    onChange={(event) => setSelectedProcedure(event.target.value)}
                    className={cn(inputClass, "appearance-none pr-9")}
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    {options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="rounded-2xl border border-line bg-background-alt/60 p-4">
                <label className="flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={sameAsPatient}
                    onChange={(event) => setSameAsPatient(event.target.checked)}
                    className="h-4 w-4 accent-[var(--ember)]"
                  />
                  I am the patient
                </label>
                {!sameAsPatient ? (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Field label="Patient name" required>
                      <input name="patientName" required className={inputClass} />
                    </Field>
                    <Field label="Relationship to patient" required>
                      <input name="relationship" required className={inputClass} />
                    </Field>
                  </div>
                ) : (
                  <>
                    <input type="hidden" name="patientName" value="Same as requester" />
                    <input type="hidden" name="relationship" value="Self" />
                  </>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Preferred date" required icon={<CalendarDays className="h-4 w-4" />}>
                  <input
                    name="date"
                    type="date"
                    required
                    min={todayISO()}
                    defaultValue={todayISO()}
                    className={inputClass}
                  />
                </Field>
                <Field label="Preferred time" required icon={<Clock className="h-4 w-4" />}>
                  <select
                    name="apptTime"
                    required
                    defaultValue="9:00am"
                    className={cn(inputClass, "appearance-none pr-9")}
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Anything we should know?">
                <textarea
                  name="other"
                  rows={3}
                  placeholder="Concerns, insurance questions, or a procedure not listed above."
                  className={cn(inputClass, "h-auto resize-none py-3")}
                />
              </Field>

              <div className="rounded-2xl border border-line p-4">
                <label className="flex cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={isNewPatient}
                    onChange={(event) => setIsNewPatient(event.target.checked)}
                    className="h-4 w-4 accent-[var(--ember)]"
                  />
                  This is my first visit to Art of the Smile
                </label>
                <input type="hidden" name="newPatient" value={isNewPatient ? "yes" : "no"} />
                <input type="hidden" name="new patient" value={isNewPatient ? "yes" : "no"} />
                {isNewPatient ? (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-3 overflow-hidden text-sm leading-relaxed text-muted"
                  >
                    Welcome. Print and fill out our new patient forms and bring
                    them with you — or fill them in when you arrive, no worries
                    either way.{" "}
                    <Link
                      href={site.newPatientFormUrl}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 font-medium text-ember underline underline-offset-4"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      New patient form (PDF)
                    </Link>
                  </motion.p>
                ) : null}
              </div>

              {status === "error" ? (
                <p className="rounded-2xl bg-ember/10 px-4 py-3 text-sm text-ember-strong">
                  Something went wrong sending your request. Please call us at{" "}
                  <a href={site.phoneHref} className="font-semibold underline">
                    {site.phone}
                  </a>{" "}
                  and we&rsquo;ll get you booked.
                </p>
              ) : null}

              <div className="flex flex-col-reverse items-stretch gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={site.paymentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted underline-offset-4 transition-colors hover:text-ember hover:underline"
                >
                  Now offering online payment
                </a>
                <Button type="submit" size="lg" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send request
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Modal>
  )
}

const inputClass =
  "h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-ember"

function Field({
  label,
  required,
  icon,
  children,
}: {
  label: string
  required?: boolean
  icon?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <label className="block space-y-1.5">
      <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-muted">
        {icon}
        {label}
        {required ? <span className="text-ember">*</span> : null}
      </span>
      {children}
    </label>
  )
}
