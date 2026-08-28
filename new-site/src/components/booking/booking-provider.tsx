"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import dynamic from "next/dynamic"

/** The form pulls in EmailJS and a date picker, so it only loads once someone asks for it. */
const BookingDialog = dynamic(
  () => import("./booking-dialog").then((mod) => mod.BookingDialog),
  { ssr: false }
)

type BookingContextValue = {
  open: (procedure?: string) => void
  close: () => void
  isOpen: boolean
  procedure?: string
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [procedure, setProcedure] = useState<string | undefined>()
  /** Doubles as the mount flag and as a remount key, so each open starts from a clean form. */
  const [openCount, setOpenCount] = useState(0)

  const open = useCallback((nextProcedure?: string) => {
    setProcedure(nextProcedure)
    setOpenCount((count) => count + 1)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({ open, close, isOpen, procedure }),
    [open, close, isOpen, procedure]
  )

  return (
    <BookingContext.Provider value={value}>
      {children}
      {openCount > 0 ? (
        <BookingDialog
          key={openCount}
          open={isOpen}
          onClose={close}
          procedure={procedure}
        />
      ) : null}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error("useBooking must be used inside a BookingProvider")
  }
  return context
}
