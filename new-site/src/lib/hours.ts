import { officeHours } from "@/data/site"

const TIMEZONE = "America/New_York"

type Status = { open: boolean; label: string }

/**
 * The practice is in Atlanta, so the open/closed badge is computed in Eastern time
 * rather than the visitor's own timezone.
 */
export function getOfficeStatus(now = new Date()): Status {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now)

  const lookup = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ""

  const weekdayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    lookup("weekday")
  )
  const minutes = Number(lookup("hour")) * 60 + Number(lookup("minute"))

  const today = officeHours.find((entry) => entry.day === weekdayIndex)
  if (!today?.open || !today.close) {
    return { open: false, label: "Closed today" }
  }

  const toMinutes = (value: string) => {
    const [hour, minute] = value.split(":").map(Number)
    return hour * 60 + minute
  }

  const opensAt = toMinutes(today.open)
  const closesAt = toMinutes(today.close)

  if (minutes < opensAt) return { open: false, label: `Opens ${today.display.split(" – ")[0]}` }
  if (minutes >= closesAt) return { open: false, label: "Closed for the day" }
  return { open: true, label: `Open until ${today.display.split(" – ")[1]}` }
}
