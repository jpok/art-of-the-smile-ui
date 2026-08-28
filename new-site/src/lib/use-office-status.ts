"use client"

import { useSyncExternalStore } from "react"
import { getOfficeStatus } from "./hours"

type Status = { open: boolean; label: string }

let snapshot: Status | null = null
const listeners = new Set<() => void>()

function refresh() {
  const next = getOfficeStatus()
  if (snapshot && snapshot.open === next.open && snapshot.label === next.label) {
    return
  }
  snapshot = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (listeners.size === 1) {
    refresh()
    // One shared minute timer keeps every badge on the page in step.
    const timer = window.setInterval(refresh, 60_000)
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) window.clearInterval(timer)
    }
  }
  return () => listeners.delete(listener)
}

const getSnapshot = () => {
  if (!snapshot) snapshot = getOfficeStatus()
  return snapshot
}

/**
 * Returns `null` during server render and hydration, then the live open/closed state.
 * Read through `useSyncExternalStore` so the clock is treated as the external source
 * it actually is, rather than mirrored into state from an effect.
 */
export function useOfficeStatus(): Status | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null)
}
