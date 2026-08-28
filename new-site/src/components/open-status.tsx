"use client"

import { useOfficeStatus } from "@/lib/use-office-status"
import { cn } from "@/lib/utils"

export function OpenStatus({ className }: { className?: string }) {
  const status = useOfficeStatus()

  if (!status) {
    return <span className={cn("block h-9", className)} aria-hidden />
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 text-sm",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        {status.open ? (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
        ) : null}
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            status.open ? "bg-emerald-500" : "bg-ember"
          )}
        />
      </span>
      {status.label}
    </span>
  )
}
