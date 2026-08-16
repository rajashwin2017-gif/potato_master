"use client"

import { CheckCircle2, Loader2, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { FadeIn } from "@/components/FadeIn"

type Status = "shipped" | "in-progress" | "coming-soon"

type RoadmapItem = {
  title: string
  description: string
  tag?: string
}

const columns: { status: Status; label: string; colour: string; icon: typeof CheckCircle2; items: RoadmapItem[] }[] = [
  {
    status: "shipped",
    label: "Shipped",
    colour: "text-emerald-600",
    icon: CheckCircle2,
    items: [
      { title: "BLE temperature sensor integration", description: "Continuous fridge and freezer monitoring via Bluetooth Low Energy sensors, with threshold alerts pushed to site managers.", tag: "Hardware" },
      { title: "Digital HACCP records", description: "Replace paper temperature logs with auto-populated, timestamped digital records that are audit-ready by default.", tag: "Compliance" },
      { title: "Multi-site dashboard", description: "Single-screen compliance overview across all locations - red/amber/green status per site, live and historical.", tag: "Visibility" },
      { title: "EHO inspection audit trail", description: "Export a complete, time-stamped compliance history for any site in PDF format, ready for an EHO inspection.", tag: "Compliance" },
      { title: "Allergen matrix builder", description: "Build and publish allergen matrices for every menu item, with version history and Natasha's Law labelling support.", tag: "Allergens" },
      { title: "Staff training records", description: "Log and track food hygiene training certificates per staff member, per site - with expiry reminders.", tag: "Operations" },
    ],
  },
  {
    status: "in-progress",
    label: "In Progress",
    colour: "text-[#E02020]",
    icon: Loader2,
    items: [
      { title: "Label printer integration", description: "Direct integration with Zebra and Brother label printers - print prep labels with allergens, use-by dates, and lot codes straight from the platform.", tag: "Hardware" },
      { title: "Corrective action workflows", description: "When a temperature breach or missed check is flagged, guide site managers through the documented corrective action process automatically.", tag: "Compliance" },
      { title: "Supplier document management", description: "Store and track supplier food safety certificates, with expiry alerts and audit-trail linkage.", tag: "Operations" },
      { title: "Mobile app (iOS + Android)", description: "Native app for site managers to complete checklists, log temperatures, and see compliance status without needing desktop access.", tag: "Mobile" },
    ],
  },
  {
    status: "coming-soon",
    label: "Coming Soon",
    colour: "text-[#0A2540]/50",
    icon: Clock,
    items: [
      { title: "API access", description: "Programmatic access to compliance data for integration with your existing POS, HR, and operations tooling.", tag: "Developer" },
      { title: "AI-assisted HACCP plan generation", description: "Generate a site-specific HACCP plan from your menu and kitchen layout - reviewed by the team before publication.", tag: "AI" },
      { title: "Food safety culture surveys", description: "Pulse surveys for kitchen staff, benchmarked against industry data and tied to your compliance score.", tag: "Culture" },
      { title: "Scheduled EHO readiness reports", description: "Weekly automated report sent to ops managers showing each site's EHO readiness score and outstanding actions.", tag: "Reporting" },
    ],
  },
]

const planned = [
  { title: "Customer-facing allergen portal", description: "A public-facing page for each location where diners can view the full allergen matrix for the current menu." },
  { title: "Catering & events compliance mode", description: "Adapted workflows for off-site catering and events, including temporary kitchen setup checklists." },
  { title: "Whistleblower reporting channel", description: "Anonymous food safety concern reporting for staff, with manager escalation." },
  { title: "Carbon footprint tracking", description: "Track food waste and energy use per site alongside compliance, for sustainability reporting." },
]

export default function ProductRoadmapPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-16 px-5 border-b border-[#0A2540]/[0.07]">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">Product Roadmap</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A2540] tracking-tight leading-tight mb-5">
              What we&apos;re building - and when.
            </h1>
            <p className="text-[#0A2540]/60 leading-relaxed max-w-xl mx-auto text-base">
              We build in public. Shipped, in progress, and coming next.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Kanban */}
      <section className="bg-[#F8FAFC] py-16 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5">
          {columns.map((col, ci) => {
            const Icon = col.icon
            return (
              <FadeIn key={col.status} delay={ci * 0.08}>
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Icon size={15} className={col.colour} />
                    <span className={`font-semibold text-sm ${col.colour}`}>{col.label}</span>
                    <span className="ml-auto bg-[#0A2540]/[0.06] text-[#0A2540]/40 text-xs font-semibold px-2 py-0.5 rounded-full">
                      {col.items.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {col.items.map((item) => (
                      <div
                        key={item.title}
                        className="bg-white border border-[#0A2540]/[0.07] rounded-2xl p-5"
                        style={{ boxShadow: "var(--shadow-sm)" }}
                      >
                        {item.tag && (
                          <span className="inline-block px-2 py-0.5 rounded-full bg-[#0A2540]/[0.05] text-[#0A2540]/45 text-xs font-semibold mb-2">
                            {item.tag}
                          </span>
                        )}
                        <p className="font-semibold text-[#0A2540] text-sm mb-1.5 leading-snug">{item.title}</p>
                        <p className="text-xs text-[#0A2540]/55 leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            )
          })}
        </div>
      </section>

      {/* Planned */}
      <section className="bg-white py-20 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-12">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">On the horizon</p>
            <h2 className="text-3xl font-bold text-[#0A2540] tracking-tight">Planned but not yet scoped.</h2>
            <p className="text-sm text-[#0A2540]/50 mt-3 max-w-md mx-auto">Things we intend to build, but haven&apos;t committed to a timeline yet. If one of these matters to you, tell us.</p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-4">
            {planned.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.06}>
                <div className="bg-[#F8FAFC] border border-[#0A2540]/[0.07] rounded-2xl p-6">
                  <p className="font-semibold text-[#0A2540] text-sm mb-2">{item.title}</p>
                  <p className="text-xs text-[#0A2540]/50 leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback CTA */}
      <section className="bg-[#0A2540] py-20 px-5 text-center">
        <FadeIn>
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Want something that&apos;s not here?</h2>
            <p className="text-white/50 mb-8 text-sm leading-relaxed">
              The roadmap is shaped by users. Tell us what&apos;s missing.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-[#E02020]/30"
            >
              Send a feature request <ArrowRight size={14} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
