"use client"

import Link from "next/link"
import { motion, useInView } from "motion/react"
import { ArrowRight, Thermometer, ClipboardCheck, LayoutGrid, UserCheck, Printer } from "lucide-react"
import { useRef } from "react"
import { FadeIn, cardVariants } from "@/components/FadeIn"
import { ViewportVideo } from "@/components/ViewportVideo"

const highlights = [
  {
    icon: Thermometer,
    title: "Live temperature monitoring",
    body: "Automated temperature monitoring for restaurants - sensors log every fridge and freezer reading automatically. Alerts fire the moment a unit drifts out of range.",
    video: "/videos/kitchen-02.mp4",
  },
  {
    icon: ClipboardCheck,
    title: "HACCP routines & logs",
    body: "Digital food safety checklists for opening checks, delivery logs, and calibration - every task timestamped with the staff member's name.",
    video: "/videos/kitchen-01.mp4",
  },
  {
    icon: LayoutGrid,
    title: "Multi-site dashboard",
    body: "Every location's compliance score in one view. Know before it becomes a problem.",
    video: "/videos/kitchen-03.mp4",
  },
  {
    icon: UserCheck,
    title: "Staff clock-in / clock-out",
    body: "Named, timestamped task completion across every site. No staff accounts needed.",
    video: "/videos/kitchen-06.mp4",
  },
  {
    icon: Printer,
    title: "Bluetooth label printing",
    body: "Print allergen-compliant prep labels from any browser. No app install. Natasha's Law ready.",
    video: "/videos/kitchen-05.mp4",
  },
]

const sections = [
  {
    category: "Temperature & Hardware",
    items: [
      {
        title: "Inkbird BLE temperature monitoring",
        body: "Automated temperature monitoring for restaurants - sensors log fridge and freezer readings continuously. Alerts fire the moment a unit drifts out of range.",
        tags: ["BLE sensors", "Auto alerts", "24/7 logging"],
      },
      {
        title: "Bluetooth label printing",
        body: "Print allergen-compliant prep labels from any browser. No app install, Natasha's Law ready.",
        tags: ["Any browser", "No app install", "Allergen flags"],
      },
    ],
  },
  {
    category: "Compliance & HACCP",
    items: [
      {
        title: "HACCP routines",
        body: "Digital food safety checklists for opening routines, delivery checks, and calibration records - completed by PIN. Every task generates a timestamped, named record.",
        tags: ["Named completion", "Timestamps", "Template library"],
      },
      {
        title: "EHO readiness score",
        body: "A live compliance score per location. Walk into any unannounced EHO inspection confident.",
        tags: ["Live score", "Per-site", "Inspection-ready"],
      },
      {
        title: "PDF compliance export",
        body: "Export temperature records, HACCP logs, and routine history as PDF for any date range.",
        tags: ["PDF export", "Any date range", "EHO suitable"],
      },
    ],
  },
  {
    category: "Allergen Management",
    items: [
      {
        title: "Allergen labelling software",
        body: "Map every dish to all 14 allergens. Updates sync instantly to label printing - full Natasha's Law compliance software built in.",
        tags: ["14 allergens", "Live sync", "Natasha's Law"],
      },
    ],
  },
  {
    category: "Multi-site & Reporting",
    items: [
      {
        title: "Multi-site dashboard",
        body: "Every location's score, alerts, and routine status in one view. Filter by site, date, or issue.",
        tags: ["All locations", "Live data", "Filterable"],
      },
      {
        title: "Staff clock-in / clock-out",
        body: "Named, timestamped task completion across every site. No staff accounts needed.",
        tags: ["Named staff", "PIN-based", "Full audit trail"],
      },
      {
        title: "Xero integration",
        body: "Xero revenue alongside compliance data. One view of the whole operation.",
        tags: ["Xero sync", "Weekly revenue", "One dashboard"],
      },
    ],
  },
  {
    category: "Access & Onboarding",
    items: [
      {
        title: "PIN-only staff login",
        body: "Staff log in by PIN on any shared device. No accounts, no app, live in hours.",
        tags: ["PIN login", "No app", "Any device"],
      },
    ],
  },
]

function SectionCards({ items }: { items: typeof sections[0]["items"] }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="grid md:grid-cols-2 gap-4">
      {items.map((item, i) => (
        <motion.div
          key={item.title}
          custom={i}
          variants={cardVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="bg-white border border-zinc-100 rounded-2xl p-7 hover:shadow-md hover:shadow-black/[0.05] hover:-translate-y-0.5 transition-all duration-300"
        >
          <h3 className="font-semibold text-zinc-900 mb-3 text-[15px] leading-snug">
            {item.title}
          </h3>
          <p className="text-sm text-zinc-500 leading-relaxed mb-5">{item.body}</p>
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <span
                key={t}
                className="text-xs font-medium bg-orange-50 text-[#E02020] px-2.5 py-1 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-20 px-5 border-b border-zinc-100">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">Features</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 tracking-tight leading-tight mb-5">
              Built for how UK restaurant groups actually operate.
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 leading-relaxed">
              HACCP compliance software, automated temperature monitoring, digital food safety checklists, and allergen labelling software - everything a UK multi-site group needs, in one platform.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Zigzag highlights */}
      <section className="bg-zinc-50 py-20 px-5">
        <div className="max-w-5xl mx-auto space-y-4">
          {highlights.map(({ icon: Icon, title, body, video }, i) => (
            <FadeIn key={title} delay={i * 0.05}>
              <div className="grid md:grid-cols-2 items-stretch bg-white border border-zinc-100 rounded-2xl overflow-hidden shadow-sm shadow-black/[0.03]">
                <div className={`aspect-video md:aspect-auto ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <ViewportVideo src={video} label={title} className="w-full h-full object-cover" />
                </div>
                <div className={`flex flex-col justify-center p-8 md:p-12 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100/60 text-[#E02020] flex items-center justify-center mb-5 shadow-sm shadow-[#E02020]/10">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-3 leading-snug tracking-tight">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{body}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Feature sections */}
      <section className="bg-white py-20 px-5">
        <div className="max-w-5xl mx-auto space-y-16">
          {sections.map((s) => (
            <div key={s.category}>
              <FadeIn>
                <h2 className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-6 pb-3 border-b border-zinc-200">
                  {s.category}
                </h2>
              </FadeIn>
              <SectionCards items={s.items} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 px-5 text-center border-t border-zinc-100">
        <FadeIn>
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-zinc-900 mb-4 tracking-tight">
              See every feature in action.
            </h2>
            <p className="text-zinc-500 mb-8 leading-relaxed">
              Book a demo and we&apos;ll walk through the features that matter most to your group.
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
