"use client"

import { useState } from "react"
import { Check, Minus, Plus } from "lucide-react"
import { DemoButton } from "@/components/ui"
import { plans } from "@/lib/pricing"
import { cn } from "@/lib/utils"

const MAX_SITES = 99
const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`

export function PlanPicker() {
  const [rolling, setRolling] = useState(false)
  const [sites, setSites] = useState(5)
  const setClamped = (n: number) => setSites(Math.min(MAX_SITES, Math.max(1, Number.isFinite(n) ? Math.round(n) : 1)))

  return (
    <div>
      <div className="flex flex-col gap-x-16 gap-y-8 sm:flex-row sm:items-start">
        <fieldset>
          <legend className="font-bold">Contract</legend>
          <div className="mt-3 inline-flex rounded-full bg-zinc-100 p-1.5">
            {[{ label: "12 months", value: false }, { label: "Rolling monthly", value: true }].map((o) => (
              <label
                key={o.label}
                className={cn(
                  "cursor-pointer rounded-full px-5 py-2.5 font-bold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand",
                  rolling === o.value ? "bg-zinc-900 text-white" : "text-zinc-600 hover:text-zinc-900",
                )}
              >
                <input type="radio" name="contract" className="sr-only" checked={rolling === o.value} onChange={() => setRolling(o.value)} />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="sites" className="font-bold">Your locations</label>
          <div className="mt-3 flex items-center sm:h-14 gap-2">
            <button type="button" onClick={() => setClamped(sites - 1)} disabled={sites <= 1} aria-label="One fewer location" className="grid size-12 place-items-center rounded-full bg-zinc-100 transition hover:bg-zinc-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40">
              <Minus size={20} />
            </button>
            <input
              id="sites"
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_SITES}
              value={sites}
              onChange={(e) => setClamped(e.target.valueAsNumber)}
              className="h-12 w-16 rounded-xl text-center text-3xl font-extrabold tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button type="button" onClick={() => setClamped(sites + 1)} disabled={sites >= MAX_SITES} aria-label="One more location" className="grid size-12 place-items-center rounded-full bg-zinc-100 transition hover:bg-zinc-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40">
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {plans.map((p) => {
          const pro = p.name === "Pro"
          const price = p.price && (rolling ? p.price.rolling : p.price.contract)
          return (
            <section key={p.name} aria-labelledby={`plan-${p.name}`} className={cn("flex flex-col rounded-2xl p-7 sm:p-8", pro ? "on-dark bg-brand text-white" : "bg-zinc-100")}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 id={`plan-${p.name}`} className="text-3xl font-extrabold tracking-[-0.02em]">{p.name}</h2>
                <p className={pro ? "text-white" : "text-zinc-600"}>{p.audience}</p>
              </div>

              <div className="mt-6 lg:min-h-44">
                <p className="text-7xl leading-none font-extrabold tracking-[-0.03em] tabular-nums">{price ? gbp(price) : "Custom"}</p>
                <p className={cn("mt-3 leading-snug", pro ? "text-white" : "text-zinc-600")}>
                  {price ? "per location, per month" : "Priced around your group"}
                  {price && (
                    <span aria-live="polite" className={cn("block font-bold", !pro && "text-zinc-900")}>
                      {gbp(price * sites)} a month for {sites} {sites === 1 ? "location" : "locations"}
                    </span>
                  )}
                </p>
                {p.name === "Core" && sites > 1 && (
                  <p className="mt-2 leading-snug text-zinc-600">Each site sees only itself. To see them together, choose Pro.</p>
                )}
              </div>

              <ul className="mt-6 mb-8 space-y-2.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-lg leading-snug">
                    <Check size={20} strokeWidth={3} aria-hidden className={cn("mt-0.5 shrink-0", !pro && "text-brand")} />
                    {h}
                  </li>
                ))}
              </ul>

              <DemoButton tone={pro ? "white" : "red"} className="mt-auto py-3.5 text-center">
                {p.price ? `Book a demo of ${p.name}` : "Talk to a founder"}
              </DemoButton>
            </section>
          )
        })}
      </div>
    </div>
  )
}
