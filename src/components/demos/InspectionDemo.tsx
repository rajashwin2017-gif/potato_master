"use client"

import { useState, type ReactNode } from "react"
import { TriangleAlert } from "lucide-react"
import { useDate } from "@/lib/use-date"
import { cn } from "@/lib/utils"

/** A row starting with a number is a date, counted in days from today. `flag` marks a row where something went wrong. */
type Row = { cells: [number | string, ...string[]]; flag?: boolean }
type RecordSheet = { ask: string; title: string; period: string; columns: string[]; rows: Row[]; note: string }

const records: RecordSheet[] = [
  {
    ask: "How cold was the walk-in this week?",
    title: "Walk-in fridge",
    period: "Last 7 days",
    columns: ["Date", "Lowest", "Highest", "Alerts"],
    rows: [
      { cells: [0, "2.8°C", "3.6°C", "None"] },
      { cells: [-1, "2.7°C", "3.9°C", "None"] },
      { cells: [-2, "2.9°C", "5.6°C", "13:40 to 14:05"], flag: true },
      { cells: [-3, "2.8°C", "3.7°C", "None"] },
      { cells: [-4, "3.0°C", "4.1°C", "None"] },
      { cells: [-5, "2.8°C", "3.8°C", "None"] },
      { cells: [-6, "2.7°C", "3.6°C", "None"] },
    ],
    note: "Logged by the sensor. Limit set to 5°C.",
  },
  {
    ask: "Who did this morning's checks?",
    title: "Opening checks",
    period: "Today",
    columns: ["Time", "Check", "Signed by"],
    rows: [
      { cells: ["07:02", "Fridge temperatures", "Lucas"] },
      { cells: ["07:05", "Prep surfaces sanitised", "Lucas"] },
      { cells: ["07:09", "Hand sanitiser restocked", "Priya"] },
      { cells: ["07:14", "Allergen board completed", "Priya"] },
      { cells: ["07:18", "Date labels and rotation", "Lucas"] },
    ],
    note: "5 of 5 complete. Names come from each person's PIN.",
  },
  {
    ask: "Was the chicken cooked through?",
    title: "Cooking temperatures",
    period: "Yesterday",
    columns: ["Time", "Food", "Core", "Probed by"],
    rows: [
      { cells: ["11:30", "Roast chicken", "78°C", "Lucas"] },
      { cells: ["12:10", "Chicken thighs", "76°C", "Lucas"] },
      { cells: ["12:45", "Fish pie", "81°C", "Sophie"] },
      { cells: ["17:20", "Roast chicken", "68°C", "Marcus"], flag: true },
      { cells: ["17:32", "Roast chicken, again", "77°C", "Marcus"] },
      { cells: ["18:05", "Beef burgers", "75°C", "Marcus"] },
    ],
    note: "The 17:20 chicken went back in the oven.",
  },
  {
    ask: "Is that probe accurate?",
    title: "Probe calibration",
    period: "Last 4 weeks",
    columns: ["Date", "Iced water", "Boiling water", "By"],
    rows: [
      { cells: [-1, "0.2°C", "99.8°C", "Priya"] },
      { cells: [-8, "0.1°C", "99.7°C", "Lucas"] },
      { cells: [-15, "0.3°C", "100.1°C", "Priya"] },
      { cells: [-22, "0.2°C", "99.9°C", "Priya"] },
    ],
    note: "Should read -1 to 1°C in iced water and 99 to 101°C in boiling.",
  },
]

function DateCell({ days }: { days: number }) {
  return useDate(days)
}

export function InspectionDemo({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0)
  const [moves, setMoves] = useState(0)
  const r = records[index]

  function show(i: number) {
    if (i === index) return
    setIndex(i)
    setMoves((n) => n + 1)
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
      <div className="min-w-0 lg:col-span-5">
        {children}
        <ul className="mt-8 border-t border-white/40">
          {records.map((q, i) => (
            <li key={q.ask} className="border-b border-white/40">
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => show(i)}
                className={cn(
                  "-mx-3 my-1 w-[calc(100%+1.5rem)] rounded-lg px-3 py-3 text-left text-lg leading-snug font-bold transition-colors sm:text-xl",
                  i === index ? "bg-white text-zinc-900" : "hover:bg-brand-dark",
                )}
              >
                &ldquo;{q.ask}&rdquo;
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative min-w-0 lg:col-span-7">
        {/* The rest of the file, underneath */}
        <div aria-hidden className="absolute inset-0 translate-y-2 rotate-3 bg-zinc-200 shadow-xl" />
        <div aria-hidden className="absolute inset-0 -rotate-2 bg-zinc-100 shadow-xl" />
        <div key={moves} className={cn("relative flex min-h-[29rem] flex-col bg-white p-5 text-zinc-900 shadow-2xl sm:min-h-[35rem] sm:p-10", moves > 0 && "animate-sheet")}>
          <div className="flex items-baseline justify-between gap-4 border-b-2 border-zinc-900 pb-3 text-sm font-semibold sm:text-base">
            <p>The Grand Arms</p>
            <p>{r.period}</p>
          </div>
          <h3 aria-live="polite" className="mt-6 text-3xl leading-none font-extrabold tracking-[-0.02em] sm:text-5xl">{r.title}</h3>
          <table className="mt-6 w-full text-left text-[0.9375rem] sm:text-lg">
            <thead>
              <tr>{r.columns.map((c) => <th key={c} scope="col" className="pr-2 pb-2 sm:pr-3 align-bottom text-sm font-semibold text-zinc-600 last:pr-0">{c}</th>)}</tr>
            </thead>
            <tbody>
              {r.rows.map((row) => (
                <tr key={row.cells.join()} className={cn("border-t border-zinc-200", row.flag && "font-bold text-brand-dark")}>
                  {row.cells.map((c, i) => (
                    <td key={i} className="py-2.5 pr-2 sm:pr-3 leading-snug tabular-nums min-[360px]:first:whitespace-nowrap last:pr-0">
                      {typeof c === "number" ? <DateCell days={c} /> : c}
                      {row.flag && i === row.cells.length - 1 && <TriangleAlert size={16} strokeWidth={2.5} aria-label="needed attention" className="ml-1.5 inline-block align-[-0.1em]" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-auto pt-6 text-sm text-zinc-600 sm:text-base">{r.note} Example record.</p>
        </div>
      </div>
    </div>
  )
}
