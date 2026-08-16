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
    body: "Potato Master is HACCP compliance software at its core. Every routine and log maps directly to a critical control point - compliance is the platform's default state, not a setting you configure.",
  },
  {
    name: "EHO Readiness",
    full: "Environmental Health Officer Inspections",
    body: "A live readiness score per location means your evidence is always there - even when inspectors arrive without notice.",
  },
  {
    name: "Natasha's Law",
    full: "Food Information (Amendment) Regulations 2021",
    body: "Full allergen labelling for all PPDS food. Potato Master manages the matrix and prints compliant labels from any browser, instantly.",
  },
  {
    name: "Food Safety Act 1990",
    full: "Core UK food safety legislation",
    body: "Every check and temperature reading is timestamped and exportable as PDF. Due diligence built in - automatically.",
  },
]

const always = [
  {
    title: "Live compliance score",
    body: "A live score per location reflecting routines, temperatures, and outstanding tasks - not a weekly report.",
  },
  {
    title: "Named audit trail",
    body: "Every task logged with the staff member's name and exact time. No manual record-keeping required.",
  },
  {
    title: "One-click PDF export",
    body: "Pull HACCP records and temperature logs for any location and date range in a format EHO inspectors accept.",
  },
  {
    title: "Real-time temperature alerts",
    body: "Alerts fire the moment a sensor leaves the safe range - giving you time to act before food is at risk.",
  },
  {
    title: "Always-current allergen matrix",
    body: "Update your menu once and every printed label reflects it. No outdated spreadsheets, no reprint errors.",
  },
  {
    title: "No inspection prep needed",
    body: "Compliance runs continuously - so there is nothing to scramble for when an EHO visit arrives unannounced.",
  },
]

function AlwaysGrid() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {always.map((a, i) => (
        <motion.div
          key={a.title}
          custom={i}
          variants={cardVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="bg-white border border-zinc-100 rounded-2xl p-7 hover:shadow-md hover:shadow-black/[0.05] hover:-translate-y-0.5 transition-all duration-300"
        >
          <div className="w-9 h-9 rounded-xl bg-[#E02020] flex items-center justify-center mb-5">
            <Check size={16} strokeWidth={2.5} className="text-white" />
          </div>
          <h3 className="font-bold text-zinc-900 mb-2 leading-snug text-base">{a.title}</h3>
          <p className="text-sm text-zinc-500 leading-relaxed">{a.body}</p>
        </motion.div>
      ))}
    </div>
  )
}

export default function CompliancePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-24 px-5 border-b border-zinc-100">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-5">UK Compliance</p>
            <h1 className="text-4xl sm:text-6xl text-zinc-900 tracking-tight leading-tight mb-6">
              Built for UK food law.
              <br />Not adapted from elsewhere.
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 leading-relaxed max-w-xl mx-auto mb-10">
              Restaurant compliance software UK food businesses trust - HACCP, EHO readiness, Natasha&apos;s Law, and the Food Safety Act covered natively. Food safety management software built for multi-site groups, not adapted from generic tools.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {["HACCP", "EHO Ready", "Natasha's Law", "Food Safety Act 1990"].map((tag) => (
                <span key={tag} className="bg-zinc-100 text-zinc-600 text-sm font-medium px-4 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Regulations */}
      <section className="bg-zinc-50 py-24 px-5">
        <div className="max-w-4xl mx-auto">
          <FadeIn className="mb-12">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">Regulations covered</p>
            <h2 className="text-3xl sm:text-4xl text-zinc-900 tracking-tight leading-snug">
              The rules Potato Master<br />keeps you on the right side of.
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {regulations.map((r, i) => (
              <FadeIn key={r.name} delay={i * 0.06}>
                <div className="bg-white border border-zinc-100 rounded-2xl p-8 flex flex-col md:flex-row md:items-start gap-6">
                  <div className="shrink-0 md:w-52">
                    <span className="inline-block bg-[#E02020] text-white text-sm font-bold px-4 py-1.5 rounded-full mb-2">
                      {r.name}
                    </span>
                    <p className="text-sm text-zinc-400 leading-snug mt-2">{r.full}</p>
                  </div>
                  <p className="text-zinc-700 leading-relaxed text-base">{r.body}</p>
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
            <h2 className="text-3xl sm:text-4xl text-zinc-900 tracking-tight leading-snug max-w-xl">
              The platform maintains compliance continuously.
            </h2>
          </FadeIn>
          <AlwaysGrid />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-900 py-24 px-5 text-center">
        <FadeIn>
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl text-white mb-4 tracking-tight">
              See compliance in practice.
            </h2>
            <p className="text-zinc-400 mb-8 leading-relaxed text-base">
              Walk through exactly how it works for your locations.
            </p>
            <Link
              href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.97] text-white font-semibold px-8 py-4 rounded-full transition-all text-base"
            >
              Book a demo
              <ArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
