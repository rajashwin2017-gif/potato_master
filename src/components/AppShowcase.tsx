"use client"

import { useRef, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FadeIn } from "@/components/FadeIn"

const screens = [
  { tag: "Analytics",        headline: "See Every £ In Real Time",        img: "/screenshots/01-analytics.jpg",      accent: "#0C2040" },
  { tag: "Multi-Location",   headline: "One App. Every Venue.",            img: "/screenshots/02-multi-location.jpg", accent: "#12184A" },
  { tag: "Daily Operations", headline: "Start Strong. Close Right.",       img: "/screenshots/03-daily-ops.jpg",      accent: "#261500" },
  { tag: "Team Management",  headline: "Your Team, Perfectly Organised",   img: "/screenshots/04-team.jpg",           accent: "#082820" },
  { tag: "Payroll",          headline: "Payroll Done in Minutes",          img: "/screenshots/05-payroll.jpg",        accent: "#140F3A" },
  { tag: "Attendance",       headline: "Track Every Hour, Effortlessly",   img: "/screenshots/06-attendance.jpg",     accent: "#091838" },
  { tag: "Smart Scheduling", headline: "Build Rotas in Minutes",           img: "/screenshots/07-rotas.jpg",          accent: "#0E1A44" },
  { tag: "Leave Management", headline: "Leave Requests, Sorted Instantly", img: "/screenshots/08-leave.jpg",          accent: "#1C0A30" },
]

const loop = [...screens, ...screens]
const SPEED = 0.9 // px per frame

export function AppShowcase() {
  const stripRef  = useRef<HTMLDivElement>(null)
  const trackRef  = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const dragging  = useRef(false)
  const dragStartX   = useRef(0)
  const dragStartOff = useRef(0)
  const rafRef    = useRef<number | undefined>(undefined)

  const tick = useCallback(() => {
    const track = trackRef.current
    if (track) {
      if (!dragging.current) offsetRef.current -= SPEED
      const half = track.scrollWidth / 2
      if (offsetRef.current < -half) offsetRef.current += half
      if (offsetRef.current > 0)     offsetRef.current -= half
      track.style.transform = `translateX(${offsetRef.current}px)`
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick)
    return () => { if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current) }
  }, [tick])

  // Non-passive touchmove to prevent page scroll while dragging carousel
  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const onTouchMove = (e: TouchEvent) => {
      if (!dragging.current) return
      e.preventDefault()
      offsetRef.current = dragStartOff.current + (e.touches[0].clientX - dragStartX.current)
    }
    strip.addEventListener("touchmove", onTouchMove, { passive: false })
    return () => strip.removeEventListener("touchmove", onTouchMove)
  }, [])

  const startDrag = (clientX: number) => {
    dragging.current  = true
    dragStartX.current   = clientX
    dragStartOff.current = offsetRef.current
  }
  const moveDrag = (clientX: number) => {
    if (!dragging.current) return
    offsetRef.current = dragStartOff.current + (clientX - dragStartX.current)
  }
  const endDrag = () => { dragging.current = false }

  return (
    <section className="bg-[#060F20] py-20 overflow-hidden">

      {/* Header */}
      <FadeIn className="px-5 text-center mb-14">
        <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">The Platform</p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight mb-4">
          Every tool your group needs.
          <br className="hidden sm:block" /> One app.
        </h2>
        <p className="text-white/45 text-sm max-w-md mx-auto leading-relaxed">
          Analytics, operations, staff scheduling, payroll, and food safety — all from a pocket-sized command centre.
        </p>
      </FadeIn>

      {/* Draggable marquee strip */}
      <div
        ref={stripRef}
        className="relative overflow-hidden select-none cursor-grab active:cursor-grabbing"
        onMouseDown={(e) => startDrag(e.clientX)}
        onMouseMove={(e) => moveDrag(e.clientX)}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
        onTouchEnd={endDrag}
      >
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#060F20] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#060F20] to-transparent z-10 pointer-events-none" />

        <div
          ref={trackRef}
          className="flex gap-6 w-max px-4"
          style={{ willChange: "transform" }}
        >
          {loop.map((s, i) => (
            <div key={i} className="shrink-0 w-[260px] md:w-[320px] lg:w-[400px] group">
              <div
                className="rounded-[2.5rem] overflow-hidden ring-1 ring-white/[0.07] group-hover:ring-white/20 group-hover:scale-[1.02] transition-all duration-500 ease-out"
                style={{ backgroundColor: s.accent, boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}
              >
                <Image
                  src={s.img}
                  alt={`${s.tag} — ${s.headline}`}
                  width={930}
                  height={1165}
                  sizes="400px"
                  className="w-full h-auto block pointer-events-none"
                  priority={i < 4}
                  draggable={false}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <FadeIn className="px-5 text-center mt-12">
        <Link
          href="/features"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white/45 hover:text-white transition-colors"
        >
          Explore all features <ArrowRight size={13} />
        </Link>
      </FadeIn>

    </section>
  )
}
