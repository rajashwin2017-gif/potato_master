"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { DemoButton } from "@/components/ui"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/compliance", label: "Compliance" },
  { href: "/pricing", label: "Pricing" },
]

export default function Nav() {
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [demoOnScreen, setDemoOnScreen] = useState(true)

  // Only ever show one demo button: the nav's appears once the page's own has scrolled away.
  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === header) continue
        if (e.isIntersecting) visible.add(e.target)
        else visible.delete(e.target)
      }
      setDemoOnScreen(visible.size > 0)
    }, { rootMargin: "-80px 0px 0px 0px" })
    // The header is observed so the callback also runs on pages without a demo button.
    observer.observe(header)
    document.querySelectorAll("[data-demo-cta]").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false) }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen])

  const showCompactDemo = !demoOnScreen && !menuOpen

  const links = navLinks.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setMenuOpen(false)}
      aria-current={pathname === href ? "page" : undefined}
      className={cn(
        "py-2 text-2xl font-bold underline-offset-8 decoration-2 decoration-brand transition-colors hover:text-zinc-900 md:text-base md:font-semibold",
        pathname === href ? "text-zinc-900 underline" : "text-zinc-600",
      )}
    >
      {label}
    </Link>
  ))

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200 bg-white px-5">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6">
        <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Potato Master, home" className="flex items-center gap-3">
          <Image src="/logo.webp" alt="" width={48} height={48} loading="eager" className="rounded-xl" />
          <span className={cn("text-2xl font-extrabold tracking-tight whitespace-nowrap text-zinc-900 transition-opacity duration-300", showCompactDemo && "max-sm:sr-only")}>Potato Master</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links}
          <div className={cn("grid transition-[grid-template-columns,opacity,visibility,margin] duration-500 ease-out-expo", demoOnScreen ? "invisible -ml-8 grid-cols-[0fr] opacity-0" : "grid-cols-[1fr]")}>
            <div className="-my-2 min-w-0 overflow-hidden py-2 whitespace-nowrap">
              <DemoButton tone="red" className="px-5 py-2.5 text-base focus-visible:-outline-offset-4 focus-visible:outline-white">Book a demo</DemoButton>
            </div>
          </div>
        </nav>

        {/* Phones have no room for the wordmark and the button, so the button takes its place */}
        {showCompactDemo && (
          <DemoButton tone="red" className="ml-auto animate-appear px-5 py-3 text-base md:hidden">Book a demo</DemoButton>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="-mr-2 p-3 text-zinc-900 md:hidden"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="flex flex-col items-start gap-2 border-t border-zinc-200 bg-white pt-4 pb-8 md:hidden">
          {links}
          <DemoButton tone="red" className="mt-4 w-full text-center">Book a demo</DemoButton>
        </nav>
      )}
    </header>
  )
}
