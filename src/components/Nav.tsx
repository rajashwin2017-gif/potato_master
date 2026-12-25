"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/compliance", label: "Compliance" },
  { href: "/pricing", label: "Pricing" },
]

export default function Nav() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = navLinks.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setMenuOpen(false)}
      aria-current={pathname === href ? "page" : undefined}
      className={cn(
        "py-2 text-base font-semibold underline-offset-8 decoration-2 decoration-brand transition-colors hover:text-zinc-900",
        pathname === href ? "text-zinc-900 underline" : "text-zinc-600",
      )}
    >
      {label}
    </Link>
  ))

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between gap-6">
        <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
          <Image src="/logo.webp" alt="" width={48} height={48} preload className="rounded-xl" />
          <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">Potato Master</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">{links}</nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
          className="md:hidden p-2 text-zinc-900"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && <nav className="md:hidden flex flex-col items-start gap-2 px-5 pb-5 bg-white">{links}</nav>}
    </header>
  )
}
