"use client"

import Link from "next/link"
import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react"
import {
  ArrowRight, Thermometer, ClipboardCheck, LayoutGrid, ShieldCheck,
  Zap, Eye, Cpu, Globe,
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
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ── Page data ─────────────────────────────────────────────────────────────────

const clients = [
  { name: "King Wing Fried Chicken", src: "/logos/king-wing.webp" },
  { name: "Smash Republic",          src: "/logos/smash-republic-sq.webp" },
  { name: "Chilo's Burgers",         src: "/logos/chilos.webp" },
  { name: "Zia Pizza",               src: "/logos/zia-pizza-sq.webp" },
  { name: "Curry Bowl Co.",          src: "/logos/curry-bowl-sq.webp" },
  { name: "The Lamb on the Strand",  src: "/logos/lamb.webp" },
  { name: "The Ship Inn",            src: "/logos/ship-inn.webp" },
  { name: "Curry Bowl Co.",          src: "/logos/curry-bowl.webp" },
]

const stats = [
  { value: 94,  suffix: "%",  label: "Compliance uplift",       note: "vs. paper baseline" },
  { value: 3,   suffix: " hrs", label: "Admin saved daily",     note: "per site manager" },
  { value: 0,   suffix: "",   label: "Failed EHO inspections",  note: "across pilot sites" },
  { value: 150, suffix: "+",  label: "Active locations",        note: "across UK groups" },
]

const features = [
  { icon: Thermometer,   title: "Live temperature monitoring", body: "Automated temperature monitoring for restaurants - sensors log every fridge and freezer automatically. Alerts fire the moment a unit drifts out of range." },
  { icon: ClipboardCheck, title: "HACCP routines & logs",      body: "Digital food safety checklists for opening checks, delivery logs, and calibration - all timestamped with named staff." },
  { icon: LayoutGrid,    title: "Multi-site dashboard",        body: "Every location's compliance score in one view. Know before it becomes a problem." },
  { icon: ShieldCheck,   title: "Allergen matrix & labels",    body: "Allergen labelling software built in - print Natasha's Law-compliant prep labels via Bluetooth from any browser." },
]

const steps = [
  { num: "1", title: "Set up your locations",      body: "Add sites, connect sensors, pair printers. Live in hours - no IT team." },
  { num: "2", title: "Staff log in by PIN",         body: "Any shared browser. No accounts, no app. Just today's tasks." },
  { num: "3", title: "You see everything remotely", body: "Scores, alerts, and outstanding tasks across every location - from any device." },
]

const hardwareCards = [
  { title: "BLE Temperature Sensors", body: "Continuous automated readings. Alerts before a fridge becomes a problem." },
  { title: "Bluetooth Label Printers", body: "Prep labels with use-by dates and allergen flags. Any browser, no app." },
  { title: "PIN-only staff login",     body: "Kitchen staff are in and out in seconds. No accounts, no friction." },
  { title: "Xero integration",         body: "Net revenue alongside compliance. One view of the whole operation." },
]

const principles = [
  { icon: Zap,   title: "Always inspection-ready",   body: "Compliance is the continuous state of the platform - not a report you run beforehand." },
  { icon: Eye,   title: "Visibility without presence", body: "Know the state of every kitchen without being in any of them." },
  { icon: Cpu,   title: "Hardware first",             body: "BLE sensors and label printers are core product, not integrations." },
  { icon: Globe, title: "UK-compliance depth",        body: "Built around HACCP, EHO workflows, and Natasha's Law - not a generic task runner." },
]

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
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
      <section className="relative bg-white -mt-[108px] pt-[calc(108px+3rem)] pb-0 px-5 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[500px] rounded-full bg-[#E02020] opacity-[0.04] blur-[160px] pointer-events-none z-0" />

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-12">

          {/* Heading block - top on mobile, top-left on desktop */}
          <div className="md:col-start-1 md:row-start-1">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 border border-zinc-200 bg-zinc-50 rounded-full px-4 py-1.5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E02020] animate-pulse" />
                <span className="text-xs font-medium text-zinc-500 tracking-widest uppercase">
                  UK food safety compliance software
                </span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.4rem,5vw,4.6rem)] text-zinc-900 leading-[0.9] tracking-wide"
            >
              Food Safety Compliance Software
              <br />for <span className="text-[#E02020]">UK Multi-Site</span>
              <br />Restaurants
            </motion.h1>
          </div>

          {/* Image - middle on mobile, right col spanning both rows on desktop */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-start-2 md:row-start-1 md:row-span-2 md:self-end"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/home-image.webp"
              alt="Kitchen manager using Potato Master on a touchscreen terminal"
              className="w-full rounded-3xl"
            />
          </motion.div>

          {/* CTA block - bottom on mobile, bottom-left on desktop */}
          <div className="md:col-start-1 md:row-start-2 pb-10 md:pb-16">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-zinc-500 leading-relaxed mb-3 max-w-md"
            >
              Stay inspection-ready across every kitchen with live temperature monitoring, digital
              HACCP logs, allergen labelling, and one real-time dashboard for your entire restaurant
              group.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm text-zinc-400 italic mb-7"
            >
              Know what&apos;s happening in every kitchen, right now.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 flex-wrap"
            >
              <Link
                href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.97] text-white font-bold px-8 py-4 rounded-xl transition-all text-sm tracking-widest uppercase shadow-lg shadow-[#E02020]/20"
              >
                Book a demo
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/product"
                className="inline-flex items-center gap-2.5 border-2 border-zinc-200 hover:border-zinc-400 text-zinc-900 font-bold px-8 py-4 rounded-xl transition-all text-sm tracking-widest uppercase"
              >
                See how it works
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ── Client logos marquee ── */}
      <section className="bg-white py-20 border-t border-zinc-100">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 text-center mb-12 tracking-tight">
            Kitchens We Keep Safe
          </h2>
        </FadeIn>
        <div
          className="relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="flex items-center animate-marquee w-max" style={{ gap: "96px" }}>
            {[...clients, ...clients].map((c, i) => (
              <img
                key={i}
                src={c.src}
                alt={c.name}
                className="h-[130px] w-auto shrink-0 object-contain brightness-0 opacity-[0.32] hover:opacity-100 hover:[filter:none] transition-all duration-300"
                draggable={false}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-white py-20 px-5 border-t border-zinc-100">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-zinc-200 border border-zinc-200 rounded-2xl overflow-hidden">
            {stats.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.08}>
                <div className="px-6 py-10 text-center h-full">
                  <p className="text-5xl sm:text-6xl text-zinc-900 leading-none tabular-nums">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-xs font-semibold text-zinc-500 mt-3 uppercase tracking-widest">{s.label}</p>
                  <p className="text-[11px] text-zinc-400 mt-1">{s.note}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <p className="text-[11px] text-zinc-300 mt-4 text-center">
            * Illustrative targets from early pilot data. Verified figures published on confirmation.
          </p>
        </div>
      </section>

      {/* ── App Showcase ── */}
      <div className="bg-white border-t border-zinc-100">
        <AppShowcase />
      </div>

      {/* ── In the kitchen ── */}
      <section className="bg-white py-24 px-5 border-t border-zinc-100">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="mb-14">
            <p className="text-[#E02020] text-xs font-bold uppercase tracking-[0.3em] mb-4">In the kitchen</p>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl text-zinc-900 leading-[0.88]">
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
            <div key={ri} className={`grid md:grid-cols-3 gap-4 ${ri > 0 ? "mt-4" : ""}`}>
              {row.map((v, i) => (
                <FadeIn key={v.src} delay={i * 0.09}>
                  <div className="rounded-xl overflow-hidden aspect-video">
                    <video src={v.src} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-3 font-semibold tracking-[0.2em] uppercase">{v.label}</p>
                </FadeIn>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-white py-24 px-5 border-t border-zinc-100">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="mb-14">
            <p className="text-[#E02020] text-xs font-bold uppercase tracking-[0.3em] mb-4">The platform</p>
            <h2 className="text-5xl sm:text-6xl lg:text-[5.5rem] text-zinc-900 leading-[0.88]">
              Everything compliance needs.
              <br />Nothing it doesn&apos;t.
            </h2>
            <p className="text-lg text-zinc-500 mt-6 max-w-2xl leading-relaxed">
              Restaurant food safety software covering temperature monitoring, HACCP logs, allergen labelling, and multi-site visibility - from one platform.
            </p>
          </FadeIn>

          <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, title, body }, i) => (
              <motion.div
                key={title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={featuresInView ? "show" : "hidden"}
                className="group bg-zinc-50 border border-zinc-200/70 rounded-2xl p-6 hover:border-[#E02020]/30 hover:shadow-xl hover:shadow-[#E02020]/[0.06] hover:-translate-y-1.5 transition-all duration-300 cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E02020]/10 text-[#E02020] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={18} />
                </div>
                <h3 className="text-2xl text-zinc-900 mb-3 leading-none">{title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed font-normal">{body}</p>
              </motion.div>
            ))}
          </div>

          <FadeIn className="mt-10">
            <Link
              href="/features"
              className="inline-flex items-center gap-2.5 border-2 border-zinc-900 text-zinc-900 font-bold px-7 py-3.5 rounded-xl text-sm tracking-widest uppercase hover:bg-zinc-900 hover:text-white transition-all"
            >
              See all features
              <ArrowRight size={13} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-white py-24 px-5 border-t border-zinc-100">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="mb-16">
            <p className="text-[#E02020] text-xs font-bold uppercase tracking-[0.3em] mb-4">How it works</p>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl text-zinc-900 leading-[0.88]">
              Up and running in hours,
              <br />not weeks.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((s, i) => (
              <FadeIn key={s.num} delay={i * 0.12}>
                <div className="text-[#E02020] text-[7rem] leading-none mb-4">{s.num}</div>
                <h3 className="text-2xl text-zinc-900 mb-3">{s.title}</h3>
                <p className="text-zinc-500 leading-relaxed text-sm font-normal">{s.body}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hardware ── */}
      <section className="bg-white py-20 px-5 border-t border-zinc-100">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-bold uppercase tracking-[0.3em] mb-4">Hardware-first</p>
            <h2 className="text-5xl sm:text-6xl text-zinc-900 leading-[0.9] mb-6">
              Hardware first. Not bolted on.
            </h2>
            <p className="text-zinc-500 leading-relaxed mb-8 text-sm font-normal">
              Sensors log every reading automatically. Label printers produce compliant prep labels on demand. Built together - nothing falls through the gaps.
            </p>
            <Link
              href="/product"
              className="inline-flex items-center gap-2.5 border-2 border-zinc-900 text-zinc-900 font-bold px-7 py-3.5 rounded-xl text-sm tracking-widest uppercase hover:bg-zinc-900 hover:text-white transition-all"
            >
              See the full platform
              <ArrowRight size={13} />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-2 gap-3.5">
            {hardwareCards.map((c, i) => (
              <FadeIn key={c.title} delay={i * 0.09}>
                <div className="bg-zinc-50 rounded-xl p-5 border border-zinc-200 h-full">
                  <h4 className="text-xl text-zinc-900 mb-2 leading-none">{c.title}</h4>
                  <p className="text-zinc-500 text-xs leading-relaxed font-normal">{c.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="bg-white py-24 px-5 border-t border-zinc-100">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="mb-14">
            <p className="text-[#E02020] text-xs font-bold uppercase tracking-[0.3em] mb-4">Built with intent</p>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl text-zinc-900 leading-[0.88]">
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
                className="group bg-zinc-50 border border-zinc-200/70 rounded-2xl p-6 hover:border-[#E02020]/25 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default"
              >
                <div className="w-9 h-9 rounded-xl bg-[#E02020]/10 text-[#E02020] flex items-center justify-center mb-4">
                  <Icon size={16} />
                </div>
                <h3 className="text-xl text-zinc-900 mb-2 leading-none">{title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-normal">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
