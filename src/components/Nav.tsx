"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/product", label: "Product" },
  { href: "/features", label: "Features" },
  { href: "/compliance", label: "Compliance" },
  { href: "/pricing", label: "Pricing" },
]

const whatWeDoItems = [
  { emoji: "👁️", bg: "#EEF2FF", hover: "#E0E7FF", title: "Monitoring",                  body: "Live oversight across all sites",               href: "/features" },
  { emoji: "❄️", bg: "#E0F2FE", hover: "#BAE6FD", title: "Fridge & Freezer Temps",      body: "Real-time temperature logging & alerts",        href: "/features" },
  { emoji: "⏱️", bg: "#FEF3C7", hover: "#FDE68A", title: "Staff Clock In/Out",           body: "Accurate time tracking for every shift",         href: "/features" },
  { emoji: "🏷️", bg: "#D1FAE5", hover: "#A7F3D0", title: "Food Labelling",               body: "Labels for packaged raw food items",             href: "/features" },
  { emoji: "📋", bg: "#FEE2E2", hover: "#FECACA", title: "Compliance Report",            body: "Audit-ready reports at any time",                href: "/features" },
  { emoji: "📱", bg: "#EDE9FE", hover: "#DDD6FE", title: "Customised App",               body: "Branded to your restaurant group",               href: "/features" },
  { emoji: "🖥️", bg: "#FFEDD5", hover: "#FED7AA", title: "Centralised Dashboard",        body: "All locations in one view",                     href: "/features" },
  { emoji: "🔔", bg: "#FCE7F3", hover: "#FBCFE8", title: "Notifications & Health Score", body: "Missed task alerts & location benchmarks",       href: "/features" },
]

const PotatoLogo = ({ size = "md" }: { size?: "sm" | "md" }) => (
  <span className={cn(
    "rounded-2xl overflow-hidden shrink-0 shadow-lg shadow-[#E02020]/35",
    size === "sm" ? "w-9 h-9" : "w-[70px] h-[70px]"
  )}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src="/logo.png"
      alt="Potato Master logo"
      width={size === "sm" ? 36 : 70}
      height={size === "sm" ? 36 : 70}
      className="w-full h-full object-cover"
    />
  </span>
)

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setDropdownOpen(true)
  }
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 120)
  }

  const isHome = pathname === "/"
  const linkBase = cn(
    "relative px-3.5 py-2 rounded-lg text-sm transition-colors",
    isHome
      ? "text-white/60 hover:text-white hover:bg-white/10"
      : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50"
  )

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? isHome
              ? "bg-black/20 backdrop-blur-xl border-b border-white/[0.06]"
              : "bg-white/70 backdrop-blur-xl border-b border-zinc-200/30"
            : "border-b border-transparent"
        )}
      >
        <div className="max-w-6xl mx-auto px-5 h-[108px] flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 shrink-0">
            <PotatoLogo />
            <span
              className={cn(isHome ? "text-white" : "text-zinc-900")}
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", letterSpacing: "0.04em", lineHeight: 1 }}
            >
              Potato Master
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {/* What do we do? dropdown trigger */}
            <div
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleClose}
            >
              <button className={cn(linkBase, "flex items-center gap-1")}>
                What do we do?
                <ChevronDown
                  size={13}
                  className={cn("transition-transform duration-200", dropdownOpen && "rotate-180")}
                />
              </button>
            </div>

            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative px-3.5 py-2 rounded-lg text-sm transition-colors",
                  isHome
                    ? pathname === href
                      ? "text-white font-medium bg-white/10"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                    : pathname === href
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
              href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 bg-[#E02020] hover:bg-[#B51515] active:scale-95 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm shadow-[#E02020]/25"
            >
              Book a demo
              <ArrowRight size={13} />
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className={cn(
                "md:hidden w-9 h-9 flex items-center justify-center rounded-lg transition-colors",
                isHome
                  ? "text-white/70 hover:text-white hover:bg-white/10"
                  : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100"
              )}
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

      {/* What do we do? dropdown panel */}
      <AnimatePresence>
        {dropdownOpen && (
          <motion.div
            key="dropdown"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="fixed top-[108px] left-0 right-0 z-40 hidden md:flex justify-center px-5 pt-2"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleClose}
          >
            <div className="max-w-5xl w-full bg-white rounded-2xl shadow-2xl shadow-black/[0.12] border border-zinc-100/80 p-3 grid grid-cols-4 gap-1.5">
              {whatWeDoItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-start gap-3 p-3.5 rounded-xl transition-all duration-150 group border border-transparent hover:border-zinc-100 hover:shadow-sm"
                  style={{ "--item-hover": item.hover } as React.CSSProperties}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = item.hover)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "")}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-lg leading-none"
                    style={{ background: item.bg }}
                  >
                    {item.emoji}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-zinc-900 text-sm leading-snug mb-0.5">{item.title}</p>
                    <p className="text-xs text-zinc-500 leading-relaxed">{item.body}</p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
                {/* What do we do items in mobile */}
                <p className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400 px-3.5 mb-2 mt-1">What do we do?</p>
                {whatWeDoItems.map(({ href, title, emoji, bg }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-zinc-700 hover:text-zinc-900 mb-0.5 transition-colors"
                    >
                      <span className="w-7 h-7 rounded-lg flex items-center justify-center text-base shrink-0" style={{ background: bg }}>
                        {emoji}
                      </span>
                      {title}
                    </Link>
                  </motion.div>
                ))}

                <div className="h-px bg-zinc-100 my-3" />

                {navLinks.map(({ href, label }, i) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (i + whatWeDoItems.length) * 0.04, duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={href}
                      onClick={() => setMenuOpen(false)}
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
                  href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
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
