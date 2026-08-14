"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Check, Mail, Clock } from "lucide-react"
import { FadeIn } from "@/components/FadeIn"

const fieldClass =
  "w-full border border-[#0A2540]/[0.12] bg-white rounded-xl px-4 py-3 text-sm text-[#0A2540] placeholder-[#0A2540]/35 focus:outline-none focus:ring-2 focus:ring-[#E02020]/20 focus:border-[#E02020] transition-colors"

const subjects = [
  "General enquiry",
  "Demo request",
  "Pricing question",
  "Technical support",
  "Partnership",
  "Press & media",
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="bg-[#F8FAFC] min-h-[calc(100vh-72px)] py-16 px-5">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-start">

        {/* Left: info */}
        <div className="pt-2">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">Get in touch</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0A2540] tracking-tight leading-snug mb-5">
              We&apos;re a small team.
              <br />You&apos;ll hear from a real person.
            </h1>
            <p className="text-[#0A2540]/60 leading-relaxed mb-10 text-sm">
              Send a message. We&apos;ll get back to you within one business day.
            </p>

            <div className="space-y-5 mb-10">
              {[
                { icon: Clock, label: "Response time", value: "Within one business day" },
                { icon: Mail, label: "Email", value: "hello@potatomaster.co.uk" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#E02020]/10 text-[#E02020] flex items-center justify-center shrink-0">
                    <Icon size={15} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0A2540]/45 uppercase tracking-wide mb-0.5">{label}</p>
                    <p className="text-sm font-medium text-[#0A2540]">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-[#0A2540]/[0.08]">
              <p className="text-sm text-[#0A2540]/45 mb-3">You might also be looking for:</p>
              <div className="flex flex-wrap gap-4">
                {[
                  ["Book a demo", "https://calendly.com/ashwinrajpro/30min"],
                  ["Product overview", "/product"],
                  ["Pricing", "/pricing"],
                ].map(([label, href]) => (
                  <Link key={href} href={href} className="text-sm text-[#E02020] hover:text-[#B51515] font-medium transition-colors inline-flex items-center gap-1">
                    {label} <ArrowRight size={11} />
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right: form */}
        <FadeIn delay={0.1}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-[#0A2540]/[0.07] rounded-2xl p-10 text-center"
                style={{ boxShadow: "var(--shadow-md)" }}
              >
                <div className="w-14 h-14 rounded-full bg-[#E02020] flex items-center justify-center mx-auto mb-5 shadow-md shadow-[#E02020]/30">
                  <Check size={24} strokeWidth={2.5} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[#0A2540] mb-3 tracking-tight">Message received</h2>
                <p className="text-[#0A2540]/60 leading-relaxed text-sm mb-6">
                  We&apos;ll get back to you within one business day.
                </p>
                <Link href="/" className="text-sm text-[#E02020] hover:text-[#B51515] font-medium transition-colors">
                  Back to home
                </Link>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSubmit}
                className="bg-white border border-[#0A2540]/[0.07] rounded-2xl p-8 space-y-5"
                style={{ boxShadow: "var(--shadow-sm)" }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2540]/55 mb-1.5 uppercase tracking-wide">First name</label>
                    <input required type="text" placeholder="Alex" className={fieldClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0A2540]/55 mb-1.5 uppercase tracking-wide">Last name</label>
                    <input required type="text" placeholder="Smith" className={fieldClass} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0A2540]/55 mb-1.5 uppercase tracking-wide">Work email</label>
                  <input required type="email" placeholder="alex@yourgroup.co.uk" className={fieldClass} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0A2540]/55 mb-1.5 uppercase tracking-wide">Company</label>
                  <input type="text" placeholder="Acme Restaurants Ltd" className={fieldClass} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0A2540]/55 mb-1.5 uppercase tracking-wide">Subject</label>
                  <select required defaultValue="" className={fieldClass}>
                    <option value="" disabled>Select a subject…</option>
                    {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0A2540]/55 mb-1.5 uppercase tracking-wide">Message</label>
                  <textarea required rows={4} placeholder="How can we help?" className={`${fieldClass} resize-none`} />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl transition-all text-sm shadow-md shadow-[#E02020]/20"
                >
                  Send message <ArrowRight size={14} />
                </button>
                <p className="text-xs text-[#0A2540]/40 text-center">We respond within one business day. No spam, ever.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </FadeIn>
      </div>
    </section>
  )
}
