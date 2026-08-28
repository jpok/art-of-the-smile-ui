"use client"

import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"
import { useEffect, useRef, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cn } from "@/lib/utils"

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Modal({
  open,
  onClose,
  children,
  label,
  className,
  variant = "panel",
}: {
  open: boolean
  onClose: () => void
  children: ReactNode
  label: string
  className?: string
  variant?: "panel" | "bare"
}) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    document.documentElement.classList.add("overflow-hidden")

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
        return
      }
      if (event.key !== "Tab") return

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()
    }, 80)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.clearTimeout(focusTimer)
      document.documentElement.classList.remove("overflow-hidden")
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  if (typeof document === "undefined") return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-3 sm:p-6">
          <motion.div
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "relative z-10 my-auto w-full",
              variant === "panel" &&
                "max-w-3xl overflow-hidden rounded-4xl bg-surface shadow-float ring-1 ring-line",
              className
            )}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className={cn(
                "absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full transition-colors",
                variant === "panel"
                  ? "bg-background-alt text-muted hover:bg-ember hover:text-ember-foreground"
                  : "bg-white/10 text-white backdrop-blur hover:bg-white/25"
              )}
            >
              <X className="h-4.5 w-4.5" />
            </button>
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  )
}
