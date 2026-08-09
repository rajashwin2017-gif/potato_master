"use client"

import Link from "next/link"
import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react"
import {
  ArrowRight, Thermometer, ClipboardCheck, LayoutGrid, ShieldCheck,
  Check, Zap, Eye, Cpu, Globe,
} from "lucide-react"
import { useRef, useEffect } from "react"
import { AppShowcase } from "@/components/AppShowcase"

// ── Animated counter ──────────────────────────────────────────────────────────

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const nodeRef = useRef<HTMLSpanElement>(null)
  const count = useMotionValue(0)
  const display = useTransform(count, (v) => String(Math.round(v)))
  const isInView = useInView(nodeRef as React.RefObject<Element>, { once: true })

  useEffect(() => {
    if (isInView && to > 0) {
      const ctrl = animate(count, to, { duration: 1.8, ease: "easeOut" })
      return ctrl.stop
    }
  }, [isInView, count, to])

  return (
    <span ref={nodeRef}>
      {to === 0 ? "0" : <motion.span>{display}</motion.span>}
      {suffix}
    </span>
  )
}

// ── Scroll-reveal wrapper ─────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.12 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ── Dashboard mockup ──────────────────────────────────────────────────────────

const mockSites = [
  { name: "King's Cross", score: 96, ok: true },
  { name: "Shoreditch", score: 88, ok: true },
  { name: "Canary Wharf", score: 71, ok: false },
  { name: "Waterloo", score: 94, ok: true },
]

const mockTemps = [
  { name: "Walk-in fridge", temp: "3.2°C", pct: 30, ok: true },
  { name: "Display fridge", temp: "4.8°C", pct: 48, ok: true },
  { name: "Prep counter", temp: "7.1°C", pct: 70, ok: false },
  { name: "Walk-in freezer", temp: "−18°C", pct: 8, ok: true },
]

function DashboardMockup() {
  return (
    <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-2xl shadow-black/10">
      {/* Browser chrome */}
      <div className="bg-zinc-50 px-4 py-3 flex items-center gap-3 border-b border-zinc-200">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
          ))}
        </div>
        <div className="flex-1 max-w-[220px] mx-auto bg-white rounded h-5 flex items-center px-2.5 border border-zinc-200/80">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 shrink-0" />
          <span className="text-[10px] text-zinc-400 truncate">app.potatomaster.co.uk</span>
        </div>
        <span className="ml-auto hidden sm:flex items-center gap-1 bg-green-50 text-green-600 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide shrink-0">
          <span className="w-1 h-1 rounded-full bg-green-400" />
          EHO Ready
        </span>
      </div>

      {/* App shell */}
      <div className="bg-white flex" style={{ minHeight: 276 }}>
        {/* Sidebar */}
        <div className="w-40 border-r border-zinc-100 py-4 hidden sm:block shrink-0">
          <p className="px-4 mb-3 text-[9px] font-semibold text-zinc-400 uppercase tracking-widest">Locations</p>
          {mockSites.map((s) => (
            <div key={s.name} className="flex items-center gap-2 px-4 py-2">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${s.ok ? "bg-green-400" : "bg-amber-400"}`} />
              <span className="text-[11px] text-zinc-600 flex-1 truncate">{s.name}</span>
              <span className="text-[11px] font-semibold text-zinc-800">{s.score}%</span>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-5 min-w-0">
          <div className="flex items-start justify-between mb-5">
            <div>
              <p className="text-sm font-semibold text-zinc-900">Group overview</p>
              <p className="text-[11px] text-zinc-400 mt-0.5">4 locations · Today</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 mb-5">
            {[
              { label: "Avg compliance", value: "87%", color: "text-green-500" },
              { label: "Temp alerts", value: "1", color: "text-amber-500" },
              { label: "Tasks today", value: "24/26", color: "text-zinc-900" },
            ].map((stat) => (
              <div key={stat.label} className="bg-zinc-50 rounded-xl p-3 border border-zinc-100">
                <p className={`text-base font-bold leading-none ${stat.color}`}>{stat.value}</p>
                <p className="text-[9px] text-zinc-400 mt-1.5 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>

          <p className="text-[9px] font-semibold text-zinc-400 uppercase tracking-widest mb-3">Live temperatures</p>
          <div className="space-y-2.5">
            {mockTemps.map((t) => (
              <div key={t.name} className="flex items-center gap-2.5">
                <span className="text-[10px] text-zinc-500 w-24 shrink-0 truncate">{t.name}</span>
                <div className="flex-1 bg-zinc-100 rounded-full h-1">
                  <div
                    className={`h-1 rounded-full ${t.ok ? "bg-green-400" : "bg-amber-400"}`}
                    style={{ width: `${t.pct}%` }}
                  />
                </div>
                <span className={`text-[10px] font-medium w-10 text-right ${t.ok ? "text-zinc-500" : "text-amber-500"}`}>
                  {t.temp}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Page data ─────────────────────────────────────────────────────────────────

const stats = [
  { value: 94, suffix: "%", label: "Compliance uplift", note: "vs. paper baseline" },
  { value: 3, suffix: " hrs", label: "Admin saved daily", note: "per site manager" },
  { value: 0, suffix: "", label: "Failed EHO inspections", note: "across pilot sites" },
  { value: 150, suffix: "+", label: "Active locations", note: "across UK groups" },
]

const features = [
  {
    icon: Thermometer,
    title: "Live temperature monitoring",
    body: "Sensors log every fridge and freezer automatically. Alerts fire the moment a unit drifts out of range.",
  },
  {
    icon: ClipboardCheck,
    title: "HACCP routines & logs",
    body: "Opening checks, delivery logs, calibration — all timestamped with named staff.",
  },
  {
    icon: LayoutGrid,
    title: "Multi-site dashboard",
    body: "Every location's compliance score in one view. Know before it becomes a problem.",
  },
  {
    icon: ShieldCheck,
    title: "Allergen matrix & labels",
    body: "Print compliant prep labels via Bluetooth from any browser. Natasha's Law ready.",
  },
]

const steps = [
  {
    num: "1",
    title: "Set up your locations",
    body: "Add sites, connect sensors, pair printers. Live in hours — no IT team.",
  },
  {
    num: "2",
    title: "Staff log in by PIN",
    body: "Any shared browser. No accounts, no app. Just today's tasks.",
  },
  {
    num: "3",
    title: "You see everything remotely",
    body: "Scores, alerts, and outstanding tasks across every location — from any device.",
  },
]

const hardwareCards = [
  { title: "BLE Temperature Sensors", body: "Continuous automated readings. Alerts before a fridge becomes a problem." },
  { title: "Bluetooth Label Printers", body: "Prep labels with use-by dates and allergen flags. Any browser, no app." },
  { title: "PIN-only staff login", body: "Kitchen staff are in and out in seconds. No accounts, no friction." },
  { title: "Xero integration", body: "Net revenue alongside compliance. One view of the whole operation." },
]

const principles = [
  { icon: Zap, title: "Always inspection-ready", body: "Compliance is the continuous state of the platform — not a report you run beforehand." },
  { icon: Eye, title: "Visibility without presence", body: "Know the state of every kitchen without being in any of them." },
  { icon: Cpu, title: "Hardware first", body: "BLE sensors and label printers are core product, not integrations." },
  { icon: Globe, title: "UK-compliance depth", body: "Built around HACCP, EHO workflows, and Natasha's Law — not a generic task runner." },
]

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  const featuresRef = useRef<HTMLDivElement>(null)
  const featuresInView = useInView(featuresRef, { once: true, amount: 0.1 })
  const principlesRef = useRef<HTMLDivElement>(null)
  const principlesInView = useInView(principlesRef, { once: true, amount: 0.1 })

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative bg-white pt-24 pb-10 px-5 overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
          {/* Dot grid */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.05)_1px,transparent_1px)] [background-size:24px_24px]" />
          {/* Brand glow — outer halo */}
          <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-[#E02020] opacity-[0.04] blur-[160px]" />
          {/* Brand glow — inner hot spot */}
          <div className="absolute top-[-40px] left-1/2 -translate-x-1/2 w-[480px] h-[360px] rounded-full bg-[#E02020] opacity-[0.07] blur-[80px]" />
          {/* Vignette fade at bottom */}
          <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-white to-transparent" />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-flex items-center gap-2 border border-zinc-200 bg-white rounded-full px-3.5 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E02020] animate-pulse" />
              <span className="text-xs font-medium text-zinc-600 tracking-wide">
                UK food safety intelligence
              </span>
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-black text-zinc-900 leading-[1.04] tracking-tighter mb-6"
          >
            Know what&apos;s happening
            <br className="hidden sm:block" />
            {" in every kitchen,"}
            <br />
            <span className="text-[#E02020]">right now.</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-xl text-zinc-500 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Real-time food safety compliance for UK multi-site restaurant groups.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-3 flex-wrap"
          >
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.97] text-white font-semibold px-7 py-3.5 rounded-full transition-all text-sm shadow-sm shadow-[#E02020]/25"
            >
              Book a demo
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/product"
              className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-900 font-medium text-sm px-4 py-3.5 transition-colors"
            >
              See how it works
              <ArrowRight size={13} />
            </Link>
          </motion.div>
        </div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 52 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-16 max-w-4xl mx-auto"
          style={{
            maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
          }}
        >
          <DashboardMockup />
        </motion.div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-white py-16 px-5 border-t border-zinc-100">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-zinc-100 border border-zinc-100 rounded-2xl overflow-hidden">
            {stats.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.07}>
                <div className="bg-white px-6 py-8 text-center h-full">
                  <p className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight tabular-nums">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-sm font-medium text-zinc-700 mt-1.5">{s.label}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{s.note}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <p className="text-xs text-zinc-400 mt-3.5 text-center">
            * Illustrative targets from early pilot data. Verified figures published on confirmation.
          </p>
        </div>
      </section>

      {/* ── App Showcase ── */}
      <AppShowcase />

      {/* ── In the kitchen ── */}
      <section className="bg-white py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-12">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">In the kitchen</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Built for real kitchens.
            </h2>
          </FadeIn>

          {[
            [
              { src: "/videos/kitchen-01.mp4", label: "Chefs staying compliant" },
              { src: "/videos/kitchen-02.mp4", label: "Live temperature checks" },
              { src: "/videos/kitchen-03.mp4", label: "Ops visibility, remotely" },
            ],
            [
              { src: "/videos/kitchen-04.mp4", label: "Live dashboard in the kitchen" },
              { src: "/videos/kitchen-05.mp4", label: "Prep labels printed instantly" },
              { src: "/videos/kitchen-06.mp4", label: "Compliant labels, printed instantly" },
            ],
          ].map((row, ri) => (
            <div key={ri} className={`grid md:grid-cols-3 gap-5 ${ri > 0 ? "mt-5" : ""}`}>
              {row.map((v, i) => (
                <FadeIn key={v.src} delay={i * 0.08}>
                  <div className="rounded-2xl overflow-hidden bg-zinc-900 aspect-video shadow-lg shadow-black/10">
                    <video src={v.src} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                  </div>
                  <p className="text-xs text-zinc-400 text-center mt-3 font-medium tracking-wide">{v.label}</p>
                </FadeIn>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-zinc-50 py-24 px-5">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-14">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">The platform</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Everything compliance needs.
              <br className="hidden md:block" />
              {" "}Nothing it doesn&apos;t.
            </h2>
          </FadeIn>

          <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, title, body }, i) => (
              <motion.div
                key={title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={featuresInView ? "show" : "hidden"}
                className="group relative bg-white border border-zinc-100 rounded-2xl p-6 hover:border-[#E02020]/25 hover:shadow-xl hover:shadow-[#E02020]/[0.06] hover:-translate-y-1 transition-all duration-300 cursor-default overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#E02020]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100/60 text-[#E02020] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm shadow-[#E02020]/10">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-semibold text-zinc-900 mb-2 leading-snug">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <FadeIn className="text-center mt-10">
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E02020] hover:text-[#B51515] transition-colors"
            >
              See all features
              <ArrowRight size={13} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-white py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-16">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Up and running in hours,
              <br className="hidden md:block" />
              {" "}not weeks.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-10 relative">
            {/* Connecting rule (desktop) */}
            <div className="absolute top-5 left-[calc(16.67%+20px)] right-[calc(16.67%+20px)] h-px bg-zinc-100 hidden md:block" />
            {steps.map((s, i) => (
              <FadeIn key={s.num} delay={i * 0.12}>
                <div className="w-10 h-10 rounded-full bg-[#E02020] text-white flex items-center justify-center font-bold text-sm mb-5 relative z-10">
                  {s.num}
                </div>
                <h3 className="font-semibold text-zinc-900 mb-2 text-lg leading-snug">{s.title}</h3>
                <p className="text-zinc-500 leading-relaxed text-sm">{s.body}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hardware (stays dark in both themes) ── */}
      <section className="bg-zinc-900 py-20 px-5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <p className="text-[#F03535] text-xs font-semibold uppercase tracking-widest mb-4">Hardware-first</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-5 leading-snug">
              Hardware first. Not bolted on.
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-8 text-sm">
              Sensors log every reading automatically. Label printers produce compliant prep labels on demand. Built together — nothing falls through the gaps.
            </p>
            <Link
              href="/product"
              className="inline-flex items-center gap-2 bg-white text-zinc-900 font-semibold px-6 py-3 rounded-full text-sm hover:bg-zinc-100 active:scale-[0.97] transition-all"
            >
              See the full platform
              <ArrowRight size={13} />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-2 gap-3.5">
            {hardwareCards.map((c, i) => (
              <FadeIn key={c.title} delay={i * 0.08}>
                <div className="bg-zinc-800 rounded-xl p-5 border border-zinc-700/50 h-full">
                  <h4 className="text-white font-semibold text-sm mb-2 leading-snug">{c.title}</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">{c.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="bg-zinc-50 py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-14">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">Built with intent</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Principles, not features.
            </h2>
          </FadeIn>

          <div ref={principlesRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {principles.map(({ icon: Icon, title, body }, i) => (
              <motion.div
                key={title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={principlesInView ? "show" : "hidden"}
                className="group relative bg-white border border-zinc-100 rounded-2xl p-6 hover:border-[#E02020]/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#E02020]/[0.05] transition-all duration-300 overflow-hidden cursor-default"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#E02020]/[0.025] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100/60 text-[#E02020] flex items-center justify-center mb-4 shadow-sm shadow-[#E02020]/10">
                    <Icon size={16} />
                  </div>
                  <h3 className="font-semibold text-zinc-900 mb-2 text-sm leading-snug">{title}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative bg-zinc-950 py-28 px-5 overflow-hidden">
        {/* Glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#E02020] opacity-[0.12] blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.025)_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>
        <FadeIn>
          <div className="relative max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 mb-6 text-sm text-zinc-400 border border-zinc-700/60 bg-zinc-800/50 rounded-full px-3.5 py-1.5">
              <Check size={12} className="text-green-400 shrink-0" />
              No slide deck. No generic demo.
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tighter mb-5 leading-[1.04]">
              See it in your operation.
            </h2>
            <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
              A short demo tailored to your group — your locations, your workflows.
            </p>
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.97] text-white font-semibold px-8 py-4 rounded-full transition-all shadow-2xl shadow-[#E02020]/30 hover:shadow-[#E02020]/40"
            >
              Book a demo
              <ArrowRight size={15} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
