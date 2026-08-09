"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/product", label: "Product" },
  { href: "/features", label: "Features" },
  { href: "/compliance", label: "Compliance" },
  { href: "/pricing", label: "Pricing" },
]

const PotatoLogo = ({ size = "md" }: { size?: "sm" | "md" }) => (
  <span className={cn(
    "rounded-xl bg-[#E02020] flex items-center justify-center shrink-0 shadow-md shadow-[#E02020]/30",
    size === "sm" ? "w-9 h-9" : "w-12 h-12"
  )}>
    <svg
      width={size === "sm" ? 18 : 24}
      height={size === "sm" ? 18 : 24}
      viewBox="0 0 24 24"
      fill="none"
    >
      {/* Potato body */}
      <path d="M12 2C9.5 2 4.5 4.5 4 9.5C3.5 14.5 6 21.5 10.5 22.5C15 23.5 21 20.5 21.5 15.5C22 10 19.5 3.5 15 2.5C14 2.2 13 2 12 2Z" fill="white"/>
      {/* Potato eyes */}
      <ellipse cx="7.5" cy="9" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7.5 9)"/>
      <ellipse cx="7" cy="12" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7 12)"/>
      <ellipse cx="7.5" cy="15" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7.5 15)"/>
      {/* Clipboard body */}
      <rect x="10" y="10" width="10" height="11" rx="1.5" fill="#E02020"/>
      {/* Clipboard clip */}
      <rect x="13" y="8" width="4.5" height="3.5" rx="1" fill="#E02020"/>
      <circle cx="15.25" cy="9.2" r="0.85" fill="white"/>
      {/* Checklist rows */}
      <circle cx="12.2" cy="13.2" r="0.5" fill="white"/>
      <rect x="13.5" y="12.75" width="5.2" height="0.85" rx="0.4" fill="white"/>
      <circle cx="12.2" cy="15.7" r="0.5" fill="white"/>
      <rect x="13.5" y="15.25" width="5.2" height="0.85" rx="0.4" fill="white"/>
      <circle cx="12.2" cy="18.2" r="0.5" fill="white"/>
      <rect x="13.5" y="17.75" width="5.2" height="0.85" rx="0.4" fill="white"/>
      {/* Checkmark */}
      <path d="M11 17.5L13.5 21L21 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>
)

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-zinc-200/60 shadow-sm shadow-black/[0.04]"
            : "bg-white border-b border-transparent"
        )}
      >
        <div className="max-w-6xl mx-auto px-5 h-[72px] flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <PotatoLogo />
            <span className="font-bold text-zinc-900 text-xl tracking-tight">
              Potato Master
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative px-3.5 py-2 rounded-lg text-sm transition-colors",
                  pathname === href
                    ? "text-zinc-900 font-medium bg-zinc-100"
                    : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href="/book-demo"
              className="hidden sm:flex items-center gap-1.5 bg-[#E02020] hover:bg-[#B51515] active:scale-95 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm shadow-[#E02020]/25"
            >
              Book a demo
              <ArrowRight size={13} />
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
            >
              <AnimatePresence mode="wait" initial={false}>
                {menuOpen ? (
                  <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X size={18} />
                  </motion.span>
                ) : (
                  <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <Menu size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              key="panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-50 w-72 bg-white shadow-2xl md:hidden border-l border-zinc-100 flex flex-col"
            >
              <div className="flex items-center justify-between px-5 h-[72px] border-b border-zinc-100 shrink-0">
                <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
                  <PotatoLogo size="sm" />
                  <span className="font-bold text-zinc-900 text-base">Potato Master</span>
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <nav className="flex-1 p-4 overflow-y-auto">
                {navLinks.map(({ href, label }, i) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={href}
                      className={cn(
                        "flex items-center px-3.5 py-3 rounded-xl text-sm font-medium mb-1 transition-colors",
                        pathname === href
                          ? "bg-zinc-100 text-zinc-900"
                          : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                      )}
                    >
                      {label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="p-4 border-t border-zinc-100 space-y-2.5 shrink-0">
                <Link
                  href="/book-demo"
                  className="flex items-center justify-center gap-1.5 h-11 bg-[#E02020] hover:bg-[#B51515] text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  Book a demo
                  <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
