"use client"

import { useRef, useEffect, useCallback } from "react"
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
    <section className="bg-white py-20 overflow-hidden">

      <h2 className="px-5 mb-12 text-center text-4xl sm:text-5xl font-extrabold text-zinc-900 tracking-tight">
        Run it all from your phone.
      </h2>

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
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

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

    </section>
  )
}
