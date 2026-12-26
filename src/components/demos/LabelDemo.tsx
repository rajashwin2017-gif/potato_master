"use client"

import { useState } from "react"
import { Check } from "lucide-react"
import { PrepLabel } from "@/components/PrepLabel"
import { ALLERGENS, dishes } from "@/lib/dishes"
import { cn } from "@/lib/utils"

export function LabelDemo() {
  const [index, setIndex] = useState(0)
  const [prints, setPrints] = useState(0)
  const dish = dishes[index]

  function print(i: number) {
    setIndex(i)
    setPrints((n) => n + 1)
  }

  return (
    <div className="grid gap-x-10 gap-y-8 rounded-2xl bg-zinc-100 p-5 sm:grid-cols-2 sm:p-8">
      <div>
        <h3 className="font-bold">Print a label for</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {dishes.map((d, i) => (
            <button
              key={d.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => print(i)}
              className={cn(
                "min-h-11 rounded-full px-4 py-2 font-semibold transition active:scale-[0.97]",
                i === index ? "bg-zinc-900 text-white" : "bg-white text-zinc-700 hover:bg-zinc-200",
              )}
            >
              {d.name}
            </button>
          ))}
        </div>

        <h3 className="mt-8 font-bold">Allergens in this dish</h3>
        <ul className="mt-3 grid grid-cols-2 gap-x-6">
          {ALLERGENS.map((a) => {
            const present = dish.allergens.includes(a)
            return (
              <li
                key={a}
                className={cn(
                  "flex items-center justify-between border-b border-zinc-300 py-1.5 transition-colors duration-300",
                  present ? "font-bold text-brand-dark" : "text-zinc-600",
                )}
              >
                {a}
                {present ? <Check size={16} strokeWidth={3} aria-label="contains" /> : <span className="sr-only">not present</span>}
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mx-auto w-full max-w-sm">
        {/* The printer: its lower lip hides the top edge of the label as it feeds out */}
        <div aria-hidden className="relative z-10 rounded-xl bg-zinc-900 px-5 pt-5 pb-3 shadow-[0_10px_20px_-8px_rgb(0_0_0/0.5)]">
          <div className="flex items-center gap-2 text-sm font-semibold text-zinc-400">
            <span className="size-2 rounded-full bg-emerald-400" /> Label printer
          </div>
          <div className="mt-4 h-1.5 rounded-full bg-black" />
        </div>
        <div className="-mt-2 min-h-[23rem] overflow-hidden px-4 pb-8" aria-live="polite">
          <PrepLabel key={prints} dish={dish} className={cn("pt-6", prints > 0 && "animate-print")} />
        </div>
      </div>
    </div>
  )
}
