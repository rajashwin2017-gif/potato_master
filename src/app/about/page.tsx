"use client"

import Link from "next/link"
import { ArrowRight, Zap, Eye, Cpu, Globe } from "lucide-react"
import { FadeIn } from "@/components/FadeIn"

const stats = [
  { value: "150+", label: "Active locations" },
  { value: "94%", label: "Compliance uplift" },
  { value: "0", label: "Failed EHO inspections" },
  { value: "3 hrs", label: "Admin saved per site/day" },
]

const team = [
  {
    initials: "AJ",
    name: "Alex Johnson",
    role: "CEO & Co-founder",
    bio: "Former restaurant operator. 8 years running food businesses and living the compliance problem.",
  },
  {
    initials: "SR",
    name: "Sam Richards",
    role: "CTO & Co-founder",
    bio: "Engineer with IoT and hardware integration background. Previously built sensor systems for food manufacturing.",
  },
  {
    initials: "ML",
    name: "Morgan Lee",
    role: "Head of Customer Success",
    bio: "Environmental health practitioner turned ops lead. Helps groups stay ahead of inspections.",
  },
]

const values = [
  { icon: Zap, title: "Always inspection-ready", body: "Compliance is a continuous state of the platform, not a pre-inspection exercise." },
  { icon: Eye, title: "Visibility without presence", body: "Know the state of every kitchen without being in any of them." },
  { icon: Cpu, title: "Hardware first", body: "BLE sensors and label printers are core product, not integrations bolted on." },
  { icon: Globe, title: "UK-compliance depth", body: "Built around HACCP, EHO workflows, and Natasha's Law - not a generic task runner." },
]

const faqs = [
  {
    q: "Why \"Potato Master\"?",
    a: "Potatoes sit at the intersection of allergens, temperature control, and prep labelling. Food safety doesn't need to take itself too seriously.",
  },
  {
    q: "Who is this built for?",
    a: "UK multi-site restaurant groups - owners and ops managers who need real-time compliance visibility without enterprise complexity.",
  },
  {
    q: "Are you UK-only?",
    a: "Yes, deliberately. UK food law has specific requirements - HACCP, EHO, Natasha's Law - that we're built for, not adapted from elsewhere.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-20 px-5 border-b border-[#0A2540]/[0.07]">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">About Potato Master</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A2540] tracking-tight leading-tight mb-5">
              Built because the problem
              <br className="hidden md:block" /> was too obvious to ignore.
            </h1>
            <p className="text-lg text-[#0A2540]/60 leading-relaxed max-w-2xl mx-auto">
              UK restaurants managed compliance with clipboards. Inspections were events to survive. We built the fix.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#0A2540] py-14 px-5">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.07}>
              <div className="text-center">
                <p className="text-3xl font-bold text-white mb-1">{s.value}</p>
                <p className="text-sm text-white/55">{s.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Origin story */}
      <section className="bg-white py-24 px-5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">Our story</p>
            <h2 className="text-3xl font-bold text-[#0A2540] tracking-tight leading-snug mb-6">
              We ran restaurants. We hated the paperwork. So we fixed it.
            </h2>
            <div className="space-y-4 text-[#0A2540]/60 leading-relaxed text-sm">
              <p>Running a UK restaurant group meant disproportionate time on compliance - and still not being confident you were actually compliant.</p>
              <p>Temperature logs filled from memory. Allergen matrices in spreadsheets nobody maintained. EHO prep was a frantic week of digging out records.</p>
              <p>We found generic task tools with compliance labels, or enterprise systems built for manufacturers. Nothing for the 10–50 location restaurant group.</p>
              <p>So we built Potato Master - from scratch, around UK food law and real restaurant workflows.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="space-y-4">
              {faqs.map((item) => (
                <div key={item.q} className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#0A2540]/[0.07]">
                  <p className="font-semibold text-[#0A2540] mb-2 text-sm">{item.q}</p>
                  <p className="text-sm text-[#0A2540]/60 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="bg-[#F8FAFC] py-24 px-5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          {[
            {
              tag: "Mission",
              headline: "Make UK food businesses continuously inspection-ready - not just on the day someone remembers to check.",
              body: "Compliance should be the permanent, automatic state of every kitchen - not a periodic event.",
            },
            {
              tag: "Vision",
              headline: "A UK food industry where no business fails an EHO inspection for a problem that software could have prevented.",
              body: "Most failures aren't wilful - they're the result of manual limits. Remove those limits and the failures go with them.",
            },
          ].map((card, i) => (
            <FadeIn key={card.tag} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-8 border border-[#0A2540]/[0.07] h-full" style={{ boxShadow: "var(--shadow-sm)" }}>
                <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">{card.tag}</p>
                <h2 className="text-xl font-bold text-[#0A2540] tracking-tight mb-4 leading-snug">{card.headline}</h2>
                <p className="text-sm text-[#0A2540]/60 leading-relaxed">{card.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-14">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">The team</p>
            <h2 className="text-3xl font-bold text-[#0A2540] tracking-tight">Small team. Deep focus.</h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.08}>
                <div className="bg-[#F8FAFC] rounded-2xl p-7 border border-[#0A2540]/[0.07] h-full">
                  <div className="w-12 h-12 rounded-xl bg-[#E02020] text-white font-bold text-sm flex items-center justify-center mb-4 shadow-md shadow-[#E02020]/25">
                    {member.initials}
                  </div>
                  <p className="font-semibold text-[#0A2540] text-[15px] mb-0.5">{member.name}</p>
                  <p className="text-xs text-[#E02020] font-semibold mb-3">{member.role}</p>
                  <p className="text-sm text-[#0A2540]/60 leading-relaxed">{member.bio}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F8FAFC] py-24 px-5">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-14">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">How we build</p>
            <h2 className="text-3xl font-bold text-[#0A2540] tracking-tight">Principles, not features.</h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map(({ icon: Icon, title, body }, i) => (
              <FadeIn key={title} delay={i * 0.07}>
                <div className="bg-white rounded-2xl p-6 border border-[#0A2540]/[0.07] h-full" style={{ boxShadow: "var(--shadow-sm)" }}>
                  <div className="w-10 h-10 rounded-xl bg-[#E02020]/10 text-[#E02020] flex items-center justify-center mb-4">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-semibold text-[#0A2540] mb-2 text-sm leading-snug">{title}</h3>
                  <p className="text-xs text-[#0A2540]/55 leading-relaxed">{body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0A2540] py-24 px-5 text-center">
        <FadeIn>
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Come and see what we&apos;ve built.</h2>
            <p className="text-white/55 mb-8 leading-relaxed text-sm">
              A short demo tailored to your group - your locations, your workflows, no generic slide deck.
            </p>
            <Link
              href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] text-white font-semibold px-7 py-3.5 rounded-full transition-all shadow-lg shadow-[#E02020]/30"
            >
              Book a demo <ArrowRight size={14} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
