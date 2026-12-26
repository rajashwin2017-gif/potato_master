"use client"

import { useState } from "react"
import { Check, X } from "lucide-react"
import { cn } from "@/lib/utils"

/** `problem` marks an entry that needs someone's attention and says why. */
type Entry = { time: string; task: string } & ({ who: string; problem?: never } | { problem: string; who?: never })
type Site = { name: string; score: number; done: number; note: string; ok: boolean; log: Entry[] }

const CHECKS = 12

const sites: Site[] = [
  {
    name: "The Grand Arms", score: 100, done: 12, note: "All clear", ok: true,
    log: [
      { time: "07:02", task: "Opening checks", who: "Lucas" },
      { time: "09:40", task: "Meat delivery, 2.4°C", who: "Priya" },
      { time: "10:05", task: "Probe calibration", who: "Priya" },
      { time: "11:30", task: "Cooked chicken, 78°C", who: "Lucas" },
    ],
  },
  {
    name: "The Crown", score: 92, done: 12, note: "Walk-in at 5.4°C", ok: false,
    log: [
      { time: "06:55", task: "Opening checks", who: "Marcus" },
      { time: "10:10", task: "Probe calibration", who: "Marcus" },
      { time: "11:15", task: "Walk-in fridge, 5.4°C", problem: "Alert sent" },
      { time: "11:40", task: "Soup reheated, 82°C", who: "Sophie" },
    ],
  },
  {
    name: "The Fox & Hound", score: 71, done: 9, note: "3 checks missed", ok: false,
    log: [
      { time: "07:20", task: "Opening checks", who: "Ryan" },
      { time: "09:00", task: "Fish delivery", problem: "Not signed off" },
      { time: "10:00", task: "Probe calibration", problem: "Not signed off" },
      { time: "11:00", task: "Prep surfaces cleaned", problem: "Not signed off" },
    ],
  },
  {
    name: "The Blue Bell", score: 100, done: 12, note: "All clear", ok: true,
    log: [
      { time: "07:10", task: "Opening checks", who: "Sarah" },
      { time: "08:45", task: "Dairy delivery, 3.0°C", who: "James" },
      { time: "10:20", task: "Probe calibration", who: "Sarah" },
      { time: "11:35", task: "Hot hold, 68°C", who: "James" },
    ],
  },
]

/** The owner's view of a group: every site's score, and the morning behind it. */
export function SiteBoard({ className }: { className?: string }) {
  const [index, setIndex] = useState(2)
  const site = sites[index]

  return (
    <div className={cn("on-dark grid overflow-hidden rounded-2xl bg-white text-zinc-900 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.55)] sm:grid-cols-[1.12fr_1fr]", className)}>
      <div className="p-3 sm:p-4">
        <div className="flex items-baseline justify-between px-3 pt-2 pb-1.5 text-sm text-zinc-600 sm:px-4">
          <p className="font-semibold">Example group</p>
          <p>EHO readiness</p>
        </div>
        <ul>
          {sites.map((s, i) => (
            <li key={s.name}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "grid w-full grid-cols-[1fr_auto] items-center gap-x-4 rounded-xl px-3 py-3 text-left transition-colors focus-visible:outline-brand sm:px-4 sm:py-3.5",
                  i === index ? "bg-zinc-100" : "hover:bg-zinc-50",
                )}
              >
                <span className="text-lg leading-snug font-bold">{s.name}</span>
                <span className={cn("row-span-2 text-4xl leading-none font-extrabold tracking-[-0.03em] tabular-nums", !s.ok && "text-brand")}>
                  {s.score}<span className="text-[0.55em]">%</span>
                </span>
                <span className={cn("leading-snug", s.ok ? "text-zinc-600" : "font-bold text-brand-dark")}>{s.note}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-zinc-900 p-6 text-white sm:p-7" aria-live="polite">
        <p className="text-xl leading-tight font-bold">{site.name}</p>
        <p className="mt-1 text-zinc-400">This morning, {site.done} of {CHECKS} checks</p>
        <ol className="mt-4">
          {site.log.map((e) => (
            <li key={e.time + e.task} className="grid grid-cols-[3rem_1fr_auto] items-center gap-x-3 border-t border-white/15 py-3">
              <span className="text-zinc-400 tabular-nums">{e.time}</span>
              <span>
                <span className="block leading-snug font-semibold">{e.task}</span>
                <span className="text-zinc-400">{e.who ?? e.problem}</span>
              </span>
              {e.who
                ? <Check size={20} strokeWidth={3} className="text-emerald-400" aria-label="done" />
                : <span className="grid size-7 place-items-center rounded-full bg-brand"><X size={16} strokeWidth={3} aria-label="needs attention" /></span>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
