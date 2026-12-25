"use client"

import { useEffect, useRef } from "react"

// autoPlay makes browsers download the whole file up front, so play on scroll instead
export function ViewportVideo({ src, label, className }: { src: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return <video ref={ref} src={src} aria-label={label} muted loop playsInline preload="metadata" className={className} />
}
