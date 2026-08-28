"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react"
import { Menu, Phone, X } from "lucide-react"
import { navigation, site } from "@/data/site"
import { useOfficeStatus } from "@/lib/use-office-status"
import { Button, ButtonLink } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { useBooking } from "@/components/booking/booking-provider"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const pathname = usePathname()
  const booking = useBooking()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const status = useOfficeStatus()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24))

  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", menuOpen)
    return () => document.documentElement.classList.remove("overflow-hidden")
  }, [menuOpen])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ember focus:px-5 focus:py-2.5 focus:text-sm focus:text-ember-foreground"
      >
        Skip to content
      </a>

      <div className="hidden border-b border-line bg-background-alt/80 lg:block">
        <div className="shell flex h-10 items-center justify-between text-[0.78rem] text-muted">
          <p>
            {site.address.street} · {site.address.neighborhood}
          </p>
          <div className="flex items-center gap-6">
            {status ? (
              <span className="flex items-center gap-2">
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    status.open ? "bg-emerald-500" : "bg-ember"
                  )}
                />
                {status.label}
              </span>
            ) : null}
            <a
              href={site.paymentUrl}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 transition-colors hover:text-ember hover:underline"
            >
              Pay online
            </a>
            <a
              href={site.phoneHref}
              className="font-medium text-foreground transition-colors hover:text-ember"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-line bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65"
            : "border-b border-transparent bg-background/40 backdrop-blur-sm"
        )}
      >
        <div className="shell flex h-18 items-center gap-6 py-3 sm:h-20">
          <Link href="/" className="group flex items-center gap-3" aria-label="Art of the Smile — home">
            <span className="relative block h-11 w-11 overflow-hidden rounded-xl sm:h-12 sm:w-12">
              <Image
                src="/logo.webp"
                alt=""
                fill
                sizes="48px"
                className="object-contain transition-transform duration-500 group-hover:scale-105"
                priority
              />
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-[1.05rem] italic tracking-tight">
                Art of the Smile
              </span>
              <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-muted">
                Brock Tekin, DMD
              </span>
            </span>
          </Link>

          <nav className="ml-auto hidden items-center lg:flex">
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-sm transition-colors",
                    active ? "text-foreground" : "text-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-ember"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                </Link>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-4 lg:gap-3">
            <ThemeToggle />
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ember hover:text-ember lg:hidden"
            >
              <Phone className="h-4 w-4" />
            </a>
            <Button
              onClick={() => booking.open()}
              size="sm"
              className="hidden sm:inline-flex"
            >
              Book online
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-foreground transition-colors hover:border-ember hover:text-ember lg:hidden"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-18 z-40 bg-background/95 backdrop-blur-xl sm:top-20 lg:hidden"
          >
            <nav className="shell flex flex-col pt-6">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline justify-between border-b border-line py-5 font-display text-3xl transition-colors hover:text-ember"
                  >
                    {item.label}
                    <span className="text-xs text-muted">
                      0{index + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="mt-8 flex flex-col gap-3"
              >
                <Button
                  size="lg"
                  onClick={() => {
                    setMenuOpen(false)
                    booking.open()
                  }}
                >
                  Book online
                </Button>
                <ButtonLink href={site.phoneHref} variant="outline" size="lg">
                  <Phone className="h-4 w-4" />
                  {site.phone}
                </ButtonLink>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
