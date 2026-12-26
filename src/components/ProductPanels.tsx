import type { ReactNode } from "react"
import { Check, TriangleAlert } from "lucide-react"
import { cn } from "@/lib/utils"

function Panel({ title, aside, children, className }: { title: string; aside: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col rounded-2xl bg-zinc-100 p-6 sm:p-8", className)}>
      <div className="flex items-baseline justify-between gap-4 border-b border-zinc-300 pb-4">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-zinc-600">{aside}</p>
      </div>
      {children}
      <p className="mt-auto pt-5 text-sm text-zinc-600">Example data.</p>
    </div>
  )
}

const units = [
  { name: "Walk-in fridge", min: 0, max: 5, now: 3.2 },
  { name: "Fish fridge", min: 0, max: 3, now: 1.8 },
  { name: "Dessert fridge", min: 0, max: 5, now: 6.1 },
  { name: "Chest freezer", min: -25, max: -18, now: -20.4 },
]

/** Every fridge and freezer in one kitchen, each against its own safe range. */
export function UnitsPanel({ className }: { className?: string }) {
  return (
    <Panel title="The Crown" aside="Now" className={className}>
      <ul>
        {units.map((u) => {
          const warm = u.now > u.max
          // The track runs one safe range's width either side, so the safe band is always the middle third
          const at = ((u.now - u.min) / (u.max - u.min) + 1) / 3
          return (
            <li key={u.name} className="border-b border-zinc-300 py-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-lg font-bold">{u.name}</p>
                <p className={cn("text-3xl leading-none font-extrabold tracking-[-0.03em] tabular-nums", warm && "text-brand-dark")}>{u.now.toFixed(1)}°C</p>
              </div>
              <div aria-hidden className="relative mt-3 h-2 rounded-full bg-zinc-300">
                <span className="absolute inset-y-0 left-1/3 w-1/3 bg-zinc-500" />
                <span className={cn("absolute top-1/2 size-4 -translate-1/2 rounded-full border-[3px] border-zinc-100", warm ? "bg-brand" : "bg-zinc-900")} style={{ left: `${at * 100}%` }} />
              </div>
              <p className={cn("mt-2 leading-snug", warm ? "font-bold text-brand-dark" : "text-zinc-600")}>
                {warm ? "Too warm. Alert sent." : `Safe between ${u.min} and ${u.max}°C`}
              </p>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}

const week = [
  { name: "The Grand Arms", ready: 100, shift: 7, net: "£18,240" },
  { name: "The Crown", ready: 92, shift: 5, net: "£12,910" },
  { name: "The Fox & Hound", ready: 71, shift: 4, net: "£9,675" },
  { name: "The Blue Bell", ready: 100, shift: 6, net: "£14,380" },
]

/** Readiness, people on shift and net revenue, site by site. */
export function GroupPanel({ className }: { className?: string }) {
  return (
    <Panel title="Your group" aside="This week" className={className}>
      <ul>
        {week.map((s) => (
          <li key={s.name} className="border-b border-zinc-300 py-4">
            <p className="text-lg font-bold">{s.name}</p>
            <dl className="mt-1.5 grid grid-cols-[1fr_1fr_auto] gap-x-4">
              {([["Readiness", `${s.ready}%`, s.ready < 80], ["On shift now", s.shift, false], ["Net revenue", s.net, false]] as const).map(([label, value, low]) => (
                <div key={label} className="flex flex-col-reverse last:min-w-24">
                  <dt className="text-sm text-zinc-600">{label}</dt>
                  <dd className={cn("text-2xl leading-tight font-extrabold tracking-[-0.02em] tabular-nums", low && "text-brand-dark")}>{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

/** One line of the owner's screen, as it would arrive. */
export function ScreenCard({ site, title, detail, alert = false }: { site: string; title: string; detail: string; alert?: boolean }) {
  return (
    <div className={cn("flex gap-3 rounded-xl p-4 text-zinc-900", alert ? "bg-white" : "bg-zinc-100")}>
      <span className={cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-white", alert ? "bg-brand" : "bg-zinc-900")}>
        {alert ? <TriangleAlert size={15} strokeWidth={2.75} aria-label="Alert" /> : <Check size={16} strokeWidth={3} aria-hidden />}
      </span>
      <div className="min-w-0">
        <p className="text-sm text-zinc-600">{site}</p>
        <p className="text-lg leading-snug font-bold">{title}</p>
        <p className="mt-0.5 leading-snug text-zinc-600">{detail}</p>
      </div>
    </div>
  )
}
