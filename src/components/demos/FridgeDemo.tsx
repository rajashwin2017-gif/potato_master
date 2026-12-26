"use client"

import { useEffect, useReducer } from "react"
import { cn } from "@/lib/utils"

const LIMIT = 5
const LEGAL = 8
const MAX = 12
const POINTS = 25
const STEP_MINUTES = 5
const START = 9 * 60

type State = { temps: number[]; minute: number; open: boolean; running: boolean; alertAt: number | null; alertTemp: number; safeAt: number | null }

const initial: State = {
  temps: [3.1, 3.2, 3.4, 3.3, 3.1, 3.0, 3.1, 3.3, 3.4, 3.2, 3.1, 3.2, 3.0, 3.1, 3.3, 3.4, 3.2, 3.1, 3.0, 3.2, 3.3, 3.4, 3.2, 3.1, 3.2],
  minute: START + (POINTS - 1) * STEP_MINUTES,
  open: false,
  running: false,
  alertAt: null,
  alertTemp: 0,
  safeAt: null,
}

function reducer(s: State, action: "toggle" | "tick"): State {
  if (action === "toggle") {
    const open = !s.open
    // Opening the door again starts a fresh incident
    return { ...s, open, running: true, ...(open && s.safeAt ? { alertAt: null, safeAt: null } : {}) }
  }
  const last = s.temps[s.temps.length - 1]
  const temp = s.open ? last + (13 - last) * 0.08 : last + (3 - last) * 0.16
  const minute = s.minute + STEP_MINUTES
  const alerted = s.alertAt === null && temp > LIMIT
  return {
    ...s,
    temps: [...s.temps.slice(1), temp],
    minute,
    running: s.open ? temp < 11.4 : temp > 3.3,
    alertAt: alerted ? minute : s.alertAt,
    alertTemp: alerted ? temp : s.alertTemp,
    safeAt: s.alertAt !== null && s.safeAt === null && temp <= LIMIT ? minute : s.safeAt,
  }
}

const clock = (m: number) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`
const y = (t: number) => 100 - (t / MAX) * 100

export function FridgeDemo() {
  const [s, dispatch] = useReducer(reducer, initial)

  useEffect(() => {
    if (!s.running) return
    const id = setInterval(() => dispatch("tick"), 450)
    return () => clearInterval(id)
  }, [s.running])

  const temp = s.temps[POINTS - 1]
  const warm = temp > LIMIT
  const line = s.temps.map((t, i) => `${(i / (POINTS - 1)) * 100},${y(t).toFixed(2)}`).join(" ")

  const status =
    s.safeAt !== null ? `Back in range at ${clock(s.safeAt)}. The alert at ${clock(s.alertAt!)} and the recovery are both on the record.`
    : s.alertAt !== null ? `Alert sent at ${clock(s.alertAt)}, as the fridge reached ${s.alertTemp.toFixed(1)}°C.`
    : s.open ? "Door open. The sensor is still logging."
    : "All normal. Every reading is logged for you."

  return (
    <div className="rounded-2xl bg-zinc-100 p-5 sm:p-8">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h3 className="font-bold">Walk-in fridge</h3>
          <p className="text-zinc-600">The Crown, {clock(s.minute)}</p>
        </div>
        <p className={cn("text-6xl leading-none font-extrabold tracking-[-0.04em] tabular-nums transition-colors duration-300 sm:text-7xl", warm ? "text-brand" : "text-zinc-900")}>
          {temp.toFixed(1)}<span className="text-[0.5em] tracking-normal">°C</span>
        </p>
      </div>

      <div className="relative mt-8 h-44 sm:h-56" role="img" aria-label={`Temperature over the last two hours. Now ${temp.toFixed(1)} degrees. Your limit is ${LIMIT} degrees, the legal limit is ${LEGAL} degrees.`}>
        {[{ t: LEGAL, label: "8°C legal limit" }, { t: LIMIT, label: "5°C your limit" }].map(({ t, label }) => (
          <div key={t} className="absolute inset-x-0 border-t border-dashed border-zinc-400" style={{ top: `${y(t)}%` }}>
            <span className="absolute bottom-1 left-0 text-sm font-medium text-zinc-600">{label}</span>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <polyline points={line} fill="none" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" className={cn("transition-[stroke] duration-300", warm ? "stroke-brand" : "stroke-zinc-900")} />
        </svg>
        <span className={cn("absolute right-0 size-4 translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-zinc-100 transition-colors duration-300", warm ? "bg-brand" : "bg-zinc-900")} style={{ top: `${y(temp)}%` }} />
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-zinc-300 pt-5 sm:flex-row sm:items-center sm:gap-6">
        <button
          type="button"
          onClick={() => dispatch("toggle")}
          className="min-h-12 w-full shrink-0 rounded-full bg-zinc-900 px-6 py-3 font-bold text-white transition hover:bg-zinc-700 active:scale-[0.97] sm:w-52"
        >
          {s.open ? "Shut the door" : "Leave the door open"}
        </button>
        <p aria-live="polite" className={cn("min-h-12 content-center leading-snug font-medium", s.alertAt !== null && s.safeAt === null ? "text-brand-dark" : "text-zinc-700")}>{status}</p>
      </div>
    </div>
  )
}
