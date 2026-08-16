"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Check } from "lucide-react"

const expects = [
  { title: "30 minutes, tailored to you", body: "We walk through the platform using your locations and workflows - not a generic slide deck." },
  { title: "No sales pressure", body: "If Potato Master isn't the right fit, we'll say so. We'd rather you know early." },
  { title: "Real answers on pricing", body: "We'll give you straightforward numbers for your group size during the call." },
]

const fieldClass =
  "w-full border border-zinc-200 bg-white rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E02020]/25 focus:border-[#E02020] transition-colors"

export default function BookDemoPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="bg-zinc-50 min-h-[calc(100vh-64px)] py-16 px-5">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-start">

        {/* Left: context */}
        <div className="pt-2">
          <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">Book a demo</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 tracking-tight leading-snug mb-5">
            See Potato Master working in your operation.
          </h1>
          <p className="text-zinc-500 leading-relaxed mb-10 text-sm">
            Fill in the form and we&apos;ll be in touch within one business day to arrange a time that works.
          </p>

          <div className="space-y-6">
            {expects.map((e) => (
              <div key={e.title} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#E02020] flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={13} strokeWidth={2.5} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-zinc-900 text-sm mb-0.5">{e.title}</p>
                  <p className="text-sm text-zinc-500 leading-relaxed">{e.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-zinc-200">
            <p className="text-sm text-zinc-400">
              Already have an account?{" "}
              <Link href="/sign-in" className="text-[#E02020] hover:text-[#B51515] font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Right: form */}
        <div>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-zinc-100 rounded-2xl p-10 text-center shadow-sm"
              >
                <div className="w-14 h-14 rounded-full bg-[#E02020] flex items-center justify-center mx-auto mb-5">
                  <Check size={24} strokeWidth={2.5} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-zinc-900 mb-3 tracking-tight">Request received</h2>
                <p className="text-zinc-500 leading-relaxed text-sm">
                  We&apos;ll be in touch within one business day to arrange a time. Keep an eye on your inbox.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onSubmit={handleSubmit}
                className="bg-white border border-zinc-100 rounded-2xl p-8 shadow-sm space-y-5"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                      First name
                    </label>
                    <input required type="text" placeholder="Alex" className={fieldClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                      Last name
                    </label>
                    <input required type="text" placeholder="Smith" className={fieldClass} />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                    Work email
                  </label>
                  <input required type="email" placeholder="alex@yourgroup.co.uk" className={fieldClass} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                    Restaurant group name
                  </label>
                  <input required type="text" placeholder="Acme Restaurants Ltd" className={fieldClass} />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                    Number of locations
                  </label>
                  <select required defaultValue="" className={fieldClass}>
                    <option value="" disabled>Select…</option>
                    <option value="2-4">2 – 4</option>
                    <option value="5-9">5 – 9</option>
                    <option value="10-19">10 – 19</option>
                    <option value="20+">20+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                    Anything specific you&apos;d like to cover?{" "}
                    <span className="text-zinc-400 font-normal normal-case">(optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. temperature monitoring, allergen labelling, EHO readiness…"
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.98] text-white font-semibold py-3.5 rounded-xl transition-all text-sm"
                >
                  Request a demo
                  <ArrowRight size={14} />
                </button>

                <p className="text-xs text-zinc-400 text-center">
                  We&apos;ll respond within one business day. No spam, ever.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
