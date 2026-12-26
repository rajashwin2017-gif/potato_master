"use client"

import Image from "next/image"
import { useRef } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

const phones = [
  { src: "/app/pin.webp", title: "PIN in", body: "Staff need a six-digit PIN. Nothing else." },
  { src: "/app/routines.webp", title: "Open and close", body: "The day's routines, ready to start." },
  { src: "/app/checklist.webp", title: "Tick it off", body: "Each check is saved with a name and time." },
  { src: "/app/sites.webp", title: "Switch site", body: "Move between venues in one tap." },
  { src: "/app/attendance.webp", title: "Clock in", body: "Hours worked, at every site." },
  { src: "/app/rota.webp", title: "Plan the week", body: "Build the rota from shift templates." },
  { src: "/app/leave.webp", title: "Approve leave", body: "Say yes or no from wherever you are." },
]

export function PhoneStrip() {
  const strip = useRef<HTMLUListElement>(null)
  const move = (dir: 1 | -1) => strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.7, behavior: "smooth" })

  return (
    <section className="overflow-hidden bg-zinc-100 py-20 sm:py-28">
      <div className="px-5">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6">
          <h2 className="text-4xl leading-none font-extrabold tracking-[-0.02em] sm:text-6xl">Run it all from your phone.</h2>
          <div className="hidden gap-2 sm:flex">
            {([[-1, "Previous screens", ArrowLeft], [1, "More screens", ArrowRight]] as const).map(([dir, label, Icon]) => (
              <button key={label} type="button" onClick={() => move(dir)} aria-label={label} className="grid size-12 place-items-center rounded-full bg-zinc-900 text-white transition hover:bg-brand active:scale-95">
                <Icon size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul
        ref={strip}
        tabIndex={0}
        aria-label="App screens"
        className="mt-12 flex snap-x snap-mandatory [scroll-padding-inline:max(1.25rem,calc((100vw-72rem)/2))] gap-6 overflow-x-auto px-[max(1.25rem,calc((100vw-72rem)/2))] pb-6 [scrollbar-width:none] sm:gap-10"
      >
        {phones.map((p) => (
          <li key={p.src} className="w-56 shrink-0 snap-start sm:w-64">
            <Image src={p.src} alt="" width={640} height={1309} sizes="256px" className="w-full" />
            <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
            <p className="mt-1 text-zinc-600">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
