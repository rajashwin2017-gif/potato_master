"use client"

import Link from "next/link"
import { motion, useInView } from "motion/react"
import { ArrowRight, Check } from "lucide-react"
import { useRef } from "react"
import { FadeIn, cardVariants } from "@/components/FadeIn"

const regulations = [
  {
    name: "HACCP",
    full: "Hazard Analysis & Critical Control Points",
    body: "Every routine and log is structured around HACCP critical control points. Compliance is the default state of the platform.",
  },
  {
    name: "EHO Readiness",
    full: "Environmental Health Officer inspections",
    body: "EHO inspections are unannounced. A live readiness score per location means the evidence is always there.",
  },
  {
    name: "Natasha's Law",
    full: "Food Information (Amendment) Regulations 2021",
    body: "Full allergen labelling is required for all PPDS food. Potato Master manages the matrix and prints compliant labels from any browser.",
  },
  {
    name: "Food Safety Act 1990",
    full: "Core UK food safety legislation",
    body: "Every check and temperature reading is timestamped and exportable as PDF. Due diligence built automatically.",
  },
]

const always = [
  { title: "Live compliance score per location", body: "Not a weekly report. A live score reflecting the current state of routines, temperature records, and outstanding tasks." },
  { title: "Named completion with timestamps", body: "Every task logged with the staff member's name and exact time. A complete audit trail without manual record-keeping." },
  { title: "PDF export for any date range", body: "Pull temperature logs, HACCP records, and routine history for any location and any period — in a format EHO inspectors can use immediately." },
  { title: "Temperature alerts in real time", body: "Alerts fire the moment a sensor reading leaves the safe range — not at the next manual check. You have time to act before food is at risk." },
  { title: "Allergen matrix always current", body: "Update your menu in one place and every label reflects it. No risk of printing allergen information from an outdated spreadsheet." },
  { title: "Unannounced inspection ready", body: "Because compliance is continuous — not periodic — there is no preparation required for an EHO visit. The platform has been doing it every day." },
]

function AlwaysGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {always.map((a, i) => (
        <motion.div
          key={a.title}
          custom={i}
          variants={cardVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="bg-white border border-zinc-100 rounded-2xl p-6 hover:shadow-md hover:shadow-black/[0.05] hover:-translate-y-0.5 transition-all duration-300"
        >
          <div className="w-8 h-8 rounded-lg bg-[#E02020] flex items-center justify-center mb-4">
            <Check size={14} strokeWidth={2.5} className="text-white" />
          </div>
          <h3 className="font-semibold text-zinc-900 mb-2 leading-snug text-sm">{a.title}</h3>
          <p className="text-xs text-zinc-500 leading-relaxed">{a.body}</p>
        </motion.div>
      ))}
    </div>
  )
}

export default function CompliancePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-20 px-5 border-b border-zinc-100">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">UK compliance</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 tracking-tight leading-tight mb-5">
              Built for UK food law.
              <br className="hidden md:block" />
              {" "}Not adapted from elsewhere.
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 leading-relaxed max-w-2xl mx-auto">
              UK food law built in — not bolted on.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Regulations */}
      <section className="bg-zinc-50 py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">Regulations covered</p>
            <h2 className="text-3xl font-bold text-zinc-900 tracking-tight mb-12">
              The rules Potato Master keeps you on the right side of.
            </h2>
          </FadeIn>

          <div className="space-y-3">
            {regulations.map((r, i) => (
              <FadeIn key={r.name} delay={i * 0.06}>
                <div className="bg-white border border-zinc-100 rounded-2xl p-7 grid md:grid-cols-3 gap-6">
                  <div>
                    <span className="inline-block bg-[#E02020] text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                      {r.name}
                    </span>
                    <p className="text-xs text-zinc-400 leading-snug mt-1">{r.full}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-zinc-600 leading-relaxed text-sm">{r.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Always inspection-ready */}
      <section className="bg-white py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="mb-12">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">Always inspection-ready</p>
            <h2 className="text-3xl font-bold text-zinc-900 tracking-tight max-w-2xl leading-snug">
              The platform maintains compliance continuously.
            </h2>
          </FadeIn>
          <AlwaysGrid />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-900 py-20 px-5 text-center">
        <FadeIn>
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">
              See compliance in practice.
            </h2>
            <p className="text-zinc-400 mb-8 leading-relaxed text-sm">
              Walk through exactly how it works for your locations.
            </p>
            <Link
              href="/book-demo"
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
