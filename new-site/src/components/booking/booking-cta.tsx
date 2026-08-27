"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { useBooking } from "@/components/booking/booking-provider"
import { cn } from "@/lib/utils"

/**
 * Thin client wrapper so server-rendered pages can drop a booking trigger anywhere
 * without becoming client components themselves.
 */
export function BookingCta({
  children,
  procedure,
  variant = "primary",
  size = "md",
  className,
}: {
  children: ReactNode
  procedure?: string
  variant?: "primary" | "outline" | "ghost" | "inverse" | "link"
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const booking = useBooking()

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={() => booking.open(procedure)}
        className={cn("underline-offset-4 transition-colors hover:underline", className)}
      >
        {children}
      </button>
    )
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={() => booking.open(procedure)}
    >
      {children}
    </Button>
  )
}
