"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Check, ChevronDown } from "lucide-react"
import { FadeIn } from "@/components/FadeIn"

const included = [
  "Multi-site compliance dashboard",
  "Live temperature monitoring (BLE sensors)",
  "HACCP routines & logs",
  "Allergen matrix management",
  "Bluetooth label printing",
  "PDF compliance export",
  "EHO readiness score per site",
  "Staff PIN login (unlimited staff)",
  "Named task completion & audit trail",
  "Xero integration",
  "Probe calibration records",
  "Food complaint log",
]

const faqs = [
  {
    q: "Is there a minimum number of locations?",
    a: "Designed for multi-site groups. Running two locations or twenty — get in touch and we'll be straight about fit.",
  },
  {
    q: "Do we need to buy the hardware separately?",
    a: "Sensors and printers are sourced separately — we advise on compatible models during onboarding. Integration is seamless.",
  },
  {
    q: "How long does onboarding take?",
    a: "A new site goes live in hours. We handle setup together on a short onboarding call.",
  },
  {
    q: "Is there a long-term contract?",
    a: "We're finalising terms. Speak to us directly.",
  },
]

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-zinc-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="font-semibold text-zinc-900 text-sm sm:text-[15px] group-hover:text-[#E02020] transition-colors">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown size={16} className="text-zinc-400" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-zinc-500 leading-relaxed pb-5 text-sm">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-20 px-5 border-b border-zinc-100">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">Pricing</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 tracking-tight leading-tight mb-5">
              Priced per location.
              <br className="hidden md:block" />
              {" "}Speak to us for your group.
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 leading-relaxed max-w-2xl mx-auto">
              Book a call and we&apos;ll give you straightforward numbers.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-zinc-50 py-24 px-5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-start">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">What&apos;s included</p>
            <h2 className="text-3xl font-bold text-zinc-900 mb-4 leading-snug tracking-tight">
              Every feature. Every location. One subscription.
            </h2>
            <p className="text-zinc-500 leading-relaxed mb-8 text-sm">
              No tiers. No upgrades. Every feature, every location, from day one.
            </p>
            <Link
              href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.97] text-white font-semibold px-6 py-3 rounded-full text-sm transition-all"
            >
              Talk to us about pricing
              <ArrowRight size={13} />
            </Link>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white border border-zinc-100 rounded-2xl p-7 shadow-sm shadow-black/[0.03]">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-5">
                Included in every plan
              </p>
              <ul className="space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-zinc-700">
                    <span className="w-5 h-5 rounded-full bg-[#E02020] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} strokeWidth={2.5} className="text-white" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 px-5">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">Common questions</p>
            <h2 className="text-3xl font-bold text-zinc-900 mb-12 tracking-tight">
              Things people ask before booking.
            </h2>
          </FadeIn>
          <div>
            {faqs.map((f) => (
              <AccordionItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-900 py-20 px-5 text-center">
        <FadeIn>
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">
              Get a number that makes sense for your group.
            </h2>
            <p className="text-zinc-400 mb-8 leading-relaxed text-sm">
              Book a short call. We&apos;ll talk through your locations and give you straightforward pricing.
            </p>
            <Link
              href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.97] text-white font-semibold px-7 py-3.5 rounded-full transition-all"
            >
              Book a demo
              <ArrowRight size={14} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
