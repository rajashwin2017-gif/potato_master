"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Check, ChevronDown, Minus } from "lucide-react"
import { FadeIn } from "@/components/FadeIn"

// ── Data ──────────────────────────────────────────────────────────────────────

const plans = [
  {
    name: "CORE",
    tagline: "For single-site operators",
    price: { monthly: 49, rolling: 99 },
    cta: "Book a demo",
    href: "https://calendly.com/ashwinrajpro/30min",
    highlight: false,
    modules: [
      "HACCP digital checklists",
      "BLE temperature monitoring",
      "Staff PIN login",
    ],
    features: [
      "Digital food safety checklists",
      "Live temperature alerts",
      "Named audit trail",
      "PDF compliance export",
      "Single-site dashboard",
      "Live chat support",
    ],
  },
  {
    name: "PRO",
    tagline: "For growing multi-site groups",
    price: { monthly: 89, rolling: 179 },
    cta: "Book a demo",
    href: "https://calendly.com/ashwinrajpro/30min",
    highlight: true,
    modules: [
      "HACCP digital checklists",
      "BLE temperature monitoring",
      "Allergen labelling",
    ],
    features: [
      "Everything in Core",
      "Multi-site dashboard",
      "Allergen matrix & label printing",
      "EHO readiness score",
      "Staff clock-in / clock-out",
      "In-depth reporting & analytics",
      "Xero integration",
      "API access",
      "Priority WhatsApp support",
    ],
  },
  {
    name: "ENTERPRISE",
    tagline: "For large chains & franchise groups",
    price: null,
    cta: "Speak with us",
    href: "https://calendly.com/ashwinrajpro/30min",
    highlight: false,
    modules: [
      "HACCP digital checklists",
      "BLE temperature monitoring",
      "Allergen labelling",
    ],
    features: [
      "Everything in Pro",
      "Dedicated account manager",
      "Custom onboarding & training",
      "SLA support",
      "Custom integrations",
    ],
  },
]

const everyPlan = [
  "Named audit trail for every check",
  "Staff PIN login - unlimited staff",
  "UK food law compliance built in",
  "Real-time temperature alerts",
  "PDF export for EHO inspections",
  "Onboarding call & setup support",
]

const pmColumn = [
  "No hidden fees or surprises",
  "Built for UK multi-site restaurants",
  "Live in hours - not weeks",
  "BLE sensors & label printers, fully integrated",
  "Continuous compliance - not spot checks",
  "HACCP, EHO & Natasha's Law native",
  "Named audit trail on every record",
]

const restColumn = [
  "Complicated fee structures",
  "Generic tools adapted for restaurants",
  "Weeks of setup and configuration",
  "Hardware sold separately, no integration",
  "Spot-check compliance only",
  "Compliance bolted on as a module",
  "Manual paper records still required",
]

const faqs = [
  {
    q: "How is pricing structured?",
    a: "Potato Master is priced per location per month. The more sites you add, the better the rate - get in touch and we'll give you a number that makes sense for your group.",
  },
  {
    q: "Do we need to buy hardware separately?",
    a: "Sensors and Bluetooth label printers are sourced separately. We advise on compatible models during onboarding and the integration is seamless.",
  },
  {
    q: "How long does onboarding take?",
    a: "Most sites go live in a few hours. We do a short onboarding call, set up your locations, connect sensors, and pair printers - together.",
  },
  {
    q: "Is there a long-term contract?",
    a: "We offer monthly billing at a lower rate, or rolling (no commitment) billing at a higher rate. Get in touch and we'll find the right fit for your group.",
  },
  {
    q: "Do staff need their own accounts or devices?",
    a: "No. Staff log in by PIN on any shared browser - tablet, phone, or desktop. No app downloads, no individual accounts needed.",
  },
]

// ── Accordion ─────────────────────────────────────────────────────────────────

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-zinc-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="font-semibold text-zinc-900 text-sm sm:text-base group-hover:text-[#E02020] transition-colors">
          {q}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0">
          <ChevronDown size={16} className="text-zinc-400" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-zinc-500 leading-relaxed pb-5 text-sm">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  const [rolling, setRolling] = useState(false)

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-zinc-950 py-24 px-5">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-5">
              Restaurant Compliance Software Pricing
            </p>
            <h1
              className="font-display text-white uppercase leading-[0.88] mb-6"
              style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}
            >
              Simple pricing,
              <br />no hidden fees.
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-xl mx-auto mb-10">
              No setup fees. No per-location markups. The price you see is the price you pay.
              Go contract-free with rolling, or save with a 12-month contract billed monthly.
            </p>

            {/* Toggle */}
            <div className="inline-flex items-center bg-zinc-900 border border-zinc-800 rounded-full p-1 gap-1">
              <button
                onClick={() => setRolling(false)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  !rolling ? "bg-white text-zinc-900" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setRolling(true)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  rolling ? "bg-white text-zinc-900" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Rolling
              </button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Pricing cards ── */}
      <section className="bg-zinc-100 py-12 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-4 items-start">
          {plans.map((plan, i) => (
            <FadeIn key={plan.name} delay={i * 0.07}>
              <div
                className={`rounded-2xl p-7 flex flex-col h-full ${
                  plan.highlight
                    ? "bg-zinc-900 ring-2 ring-[#E02020]"
                    : "bg-white border border-zinc-200"
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest bg-[#E02020] text-white px-3 py-1 rounded-full self-start mb-4">
                    Most popular
                  </span>
                )}

                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-1">
                  {plan.tagline}
                </p>
                <h2 className={`text-2xl font-bold mb-5 ${plan.highlight ? "text-white" : "text-zinc-900"}`}>
                  {plan.name}
                </h2>

                {/* Price */}
                <div className="mb-6">
                  {plan.price ? (
                    <>
                      <div className="flex items-end gap-1">
                        <span className={`text-5xl font-bold leading-none ${plan.highlight ? "text-white" : "text-zinc-900"}`}>
                          £{rolling ? plan.price.rolling : plan.price.monthly}
                        </span>
                        <span className="text-sm text-zinc-400 mb-1.5">/location/mo</span>
                      </div>
                      {rolling && (
                        <p className="text-xs text-zinc-400 mt-1.5">No contract - cancel anytime</p>
                      )}
                    </>
                  ) : (
                    <p className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-zinc-900"}`}>
                      Custom
                    </p>
                  )}
                </div>

                {/* CTA */}
                <Link
                  href={plan.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all mb-8 ${
                    plan.highlight
                      ? "bg-[#E02020] hover:bg-[#B51515] text-white"
                      : "bg-zinc-900 hover:bg-zinc-800 text-white"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={13} />
                </Link>

                {/* Modules */}
                <p className={`text-[10px] font-bold uppercase tracking-widest mb-3 ${plan.highlight ? "text-zinc-500" : "text-zinc-400"}`}>
                  Compliance modules
                </p>
                <ul className="space-y-2.5 mb-7">
                  {plan.modules.map((item) => (
                    <li key={item} className={`flex items-center gap-2.5 text-sm ${plan.highlight ? "text-zinc-300" : "text-zinc-700"}`}>
                      <span className="w-4 h-4 rounded-full bg-[#E02020] flex items-center justify-center shrink-0">
                        <Check size={9} strokeWidth={2.5} className="text-white" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Key features */}
                <p className={`text-[10px] font-bold uppercase tracking-widest mb-3 ${plan.highlight ? "text-zinc-500" : "text-zinc-400"}`}>
                  Key features
                </p>
                <ul className="space-y-2.5">
                  {plan.features.map((item) => (
                    <li key={item} className={`flex items-start gap-2.5 text-sm ${plan.highlight ? "text-zinc-300" : "text-zinc-700"}`}>
                      <span className="w-4 h-4 rounded-full bg-[#E02020] flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={9} strokeWidth={2.5} className="text-white" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── Enterprise banner ── */}
      <section className="bg-[#E02020] py-7 px-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg uppercase tracking-wide">Enterprise pricing</p>
            <p className="text-white/70 text-sm mt-0.5">Custom pricing, rates, tech, implementation and support</p>
          </div>
          <Link
            href="https://calendly.com/ashwinrajpro/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#E02020] hover:bg-zinc-100 font-bold px-6 py-3 rounded-full text-sm transition-all shrink-0"
          >
            Speak with a founder
            <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* ── Why Potato Master vs The Rest ── */}
      <section className="bg-zinc-950 py-20 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-12">
            <p className="text-zinc-500 text-xs font-semibold uppercase tracking-widest mb-4">
              Why restaurant owners stick with Potato Master
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Old tech that feels clunky. Hidden fees. Non-existent support.
              <br />
              <span className="text-zinc-400">None of that is us.</span>
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-zinc-800">
            {/* PM column */}
            <div className="bg-zinc-900 p-8">
              <p className="text-sm font-bold text-white uppercase tracking-widest mb-7">
                Potato Master
              </p>
              <ul className="space-y-4">
                {pmColumn.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-200">
                    <span className="w-5 h-5 rounded-full bg-[#E02020] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} strokeWidth={2.5} className="text-white" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* The rest column */}
            <div className="bg-zinc-800 p-8">
              <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-7">
                The rest
              </p>
              <ul className="space-y-4">
                {restColumn.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-500">
                    <span className="w-5 h-5 rounded-full bg-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Minus size={10} strokeWidth={2.5} className="text-zinc-400" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-20 px-5">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="mb-12">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">Common questions</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Frequently asked questions.
            </h2>
          </FadeIn>
          <div>
            {faqs.map((f) => (
              <Faq key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-white py-20 px-5 border-t border-zinc-100 text-center">
        <FadeIn>
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-4 tracking-tight">
              Ready to get your kitchens compliant?
            </h2>
            <p className="text-zinc-500 mb-8 leading-relaxed">
              Book a short demo and we&apos;ll walk through the platform with your group in mind.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link
                href="https://calendly.com/ashwinrajpro/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.97] text-white font-semibold px-8 py-4 rounded-full transition-all"
              >
                Book a demo
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border-2 border-zinc-200 hover:border-zinc-400 text-zinc-900 font-semibold px-8 py-4 rounded-full transition-all"
              >
                Talk to us
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
