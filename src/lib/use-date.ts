import { useSyncExternalStore } from "react"

const fmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Europe/London" })
const noop = () => () => {}

function inWords(days: number) {
  if (days === 0) return "Today"
  if (Math.abs(days) === 1) return days > 0 ? "Tomorrow" : "Yesterday"
  return days > 0 ? `In ${days} days` : `${-days} days ago`
}

/** A date counted from today, like "Sun 27 Dec". Pages are prerendered, so the server falls back to words. */
export function useDate(daysFromToday: number) {
  return useSyncExternalStore(
    noop,
    () => fmt.format(Date.now() + daysFromToday * 86_400_000).replace(",", ""),
    () => inWords(daysFromToday),
  )
}
