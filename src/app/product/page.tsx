"use client"

import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { FadeIn } from "@/components/FadeIn"

const pillars = [
  {
    title: "Real-time visibility across every site",
    body: "Multi-site restaurant management software that gives you every location's live compliance score, alerts, and routine status in one view - without being on-site.",
    detail: ["Per-site compliance scores", "Live temperature alerts", "Routine completion tracking", "Named staff activity log"],
  },
  {
    title: "Hardware that's part of the product",
    body: "Sensors log temperatures automatically. Label printers produce allergen-compliant labels from any browser - no app, no failures.",
    detail: ["Inkbird BLE temperature sensors", "Bluetooth label printers", "Automatic logging - no manual entry", "Works on any shared browser"],
  },
  {
    title: "UK compliance depth, built in",
    body: "HACCP workflows, allergen matrix, EHO scoring, and PDF export - built around actual UK requirements.",
    detail: ["HACCP critical control points", "Allergen matrix (Natasha's Law)", "EHO readiness score", "PDF export for inspections"],
  },
  {
    title: "Zero friction for kitchen staff",
    body: "Staff log in by PIN on any shared device. No accounts, no app, no training.",
    detail: ["PIN-only login", "Task list view only", "Bluetooth label printing", "Clock-in / clock-out"],
  },
]

const users = [
  {
    role: "Group owners & directors",
    desc: "Open the dashboard remotely to see the live state of all locations. Compliance scores, temperature alerts, missed routines - without being on-site.",
  },
  {
    role: "Operations managers",
    desc: "Use the platform daily to assign routines, chase compliance gaps, and prepare for inspections. Export PDF evidence for any site, any date range.",
  },
  {
    role: "Site managers & head chefs",
    desc: "Log in by PIN to see today's task list, complete checks, and print food labels. No account creation, no app download.",
  },
]

export default function ProductPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-20 px-5 border-b border-zinc-100">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">Product overview</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 tracking-tight leading-tight mb-5">
              One platform. Every kitchen.
              <br className="hidden md:block" />
              {" "}Always compliant.
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 leading-relaxed max-w-2xl mx-auto mb-8">
              Restaurant food safety management software for UK multi-site groups - owners get real-time visibility, staff get a task list, inspectors get a complete audit trail.
            </p>
            <Link
              href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.97] text-white font-semibold px-7 py-3.5 rounded-full transition-all text-sm"
            >
              Book a demo
              <ArrowRight size={14} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Platform pillars */}
      <section className="bg-zinc-50 py-24 px-5">
        <div className="max-w-6xl mx-auto space-y-4">
          {pillars.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.04}>
              <div
                className={`grid md:grid-cols-2 gap-10 items-start bg-white border border-zinc-100 rounded-2xl p-8 md:p-10 hover:shadow-md hover:shadow-black/[0.04] transition-shadow ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 leading-snug tracking-tight">
                    {p.title}
                  </h2>
                  <p className="text-zinc-500 leading-relaxed mb-6 text-sm">{p.body}</p>
                  <Link
                    href="/features"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E02020] hover:text-[#B51515] transition-colors"
                  >
                    See full feature details
                    <ArrowRight size={13} />
                  </Link>
                </div>
                <ul className="space-y-3">
                  {p.detail.map((d) => (
                    <li key={d} className="flex items-center gap-3 text-sm text-zinc-700">
                      <span className="w-5 h-5 rounded-full bg-[#E02020] flex items-center justify-center shrink-0">
                        <Check size={10} strokeWidth={2.5} className="text-white" />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-white py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-14">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">Who it&apos;s for</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
              Three roles. One platform.
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-4">
            {users.map((u, i) => (
              <FadeIn key={u.role} delay={i * 0.08}>
                <div className="border border-zinc-100 rounded-2xl p-7 bg-zinc-50 h-full">
                  <h3 className="font-semibold text-zinc-900 mb-3 text-[15px]">{u.role}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{u.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-900 py-20 px-5 text-center">
        <FadeIn>
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Ready to see it working?</h2>
            <p className="text-zinc-400 mb-8 leading-relaxed text-sm">
              Book a short demo and we&apos;ll walk through the platform with your locations in mind.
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
