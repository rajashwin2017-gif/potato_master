"use client"

import { useRef, useEffect, useCallback } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FadeIn } from "@/components/FadeIn"
import { cardHtmls } from "./appShowcaseCards"

const SCALE = 0.54
const CARD_W = Math.round(430 * SCALE)  // 232
const CARD_H = Math.round(932 * SCALE)  // 503

const loop = [...cardHtmls, ...cardHtmls]
const SPEED = 0.6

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
          className="flex gap-5 w-max px-10 items-center"
          style={{ willChange: "transform" }}
        >
          {loop.map((html, i) => (
            <div
              key={i}
              className="shrink-0"
              style={{
                width: CARD_W,
                height: CARD_H,
                overflow: "hidden",
                borderRadius: 17,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: 430,
                  height: 932,
                  transform: `scale(${SCALE})`,
                  transformOrigin: "top left",
                  pointerEvents: "none",
                }}
                dangerouslySetInnerHTML={{ __html: html }}
              />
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
