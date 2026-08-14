"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight } from "lucide-react"

const fieldClass =
  "w-full border border-zinc-200 bg-white rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E02020]/25 focus:border-[#E02020] transition-colors"

export default function SignInPage() {
  const [mode, setMode] = useState<"account" | "pin">("account")

  return (
    <section className="min-h-[calc(100vh-64px)] bg-zinc-50 flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white border border-zinc-100 rounded-2xl p-8 shadow-sm shadow-black/[0.04]">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-8">
            <span className="w-8 h-8 rounded-lg bg-[#E02020] flex items-center justify-center">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C9.5 2 4.5 4.5 4 9.5C3.5 14.5 6 21.5 10.5 22.5C15 23.5 21 20.5 21.5 15.5C22 10 19.5 3.5 15 2.5C14 2.2 13 2 12 2Z" fill="white"/>
                <ellipse cx="7.5" cy="9" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7.5 9)"/>
                <ellipse cx="7" cy="12" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7 12)"/>
                <ellipse cx="7.5" cy="15" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7.5 15)"/>
                <rect x="10" y="10" width="10" height="11" rx="1.5" fill="#E02020"/>
                <rect x="13" y="8" width="4.5" height="3.5" rx="1" fill="#E02020"/>
                <circle cx="15.25" cy="9.2" r="0.85" fill="white"/>
                <circle cx="12.2" cy="13.2" r="0.5" fill="white"/>
                <rect x="13.5" y="12.75" width="5.2" height="0.85" rx="0.4" fill="white"/>
                <circle cx="12.2" cy="15.7" r="0.5" fill="white"/>
                <rect x="13.5" y="15.25" width="5.2" height="0.85" rx="0.4" fill="white"/>
                <circle cx="12.2" cy="18.2" r="0.5" fill="white"/>
                <rect x="13.5" y="17.75" width="5.2" height="0.85" rx="0.4" fill="white"/>
                <path d="M11 17.5L13.5 21L21 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span className="font-semibold text-zinc-900 text-[15px] tracking-tight">
              Potato Master
            </span>
          </div>

          <h1 className="text-2xl font-bold text-zinc-900 mb-1 tracking-tight">Sign in</h1>
          <p className="text-sm text-zinc-500 mb-7">
            {mode === "account"
              ? "For managers and owners accessing the full dashboard."
              : "For kitchen staff accessing today's task list."}
          </p>

          {/* Mode toggle */}
          <div className="flex bg-zinc-100 rounded-xl p-1 mb-7 gap-1">
            {(["account", "pin"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 text-sm font-medium py-2 rounded-lg transition-all ${
                  mode === m
                    ? "bg-white text-zinc-900 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-700"
                }`}
              >
                {m === "account" ? "Manager / Owner" : "Kitchen staff (PIN)"}
              </button>
            ))}
          </div>

          {/* Forms */}
          <AnimatePresence mode="wait">
            {mode === "account" ? (
              <motion.form
                key="account"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                    Email address
                  </label>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@yourgroup.co.uk"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-zinc-700 uppercase tracking-wide">
                      Password
                    </label>
                    <Link href="#" className="text-xs text-[#E02020] hover:text-[#B51515] transition-colors">
                      Forgot password?
                    </Link>
                  </div>
                  <input
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className={fieldClass}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.98] text-white font-semibold py-3 rounded-xl transition-all text-sm mt-2"
                >
                  Sign in
                  <ArrowRight size={13} />
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="pin"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                    Location
                  </label>
                  <select className={fieldClass}>
                    <option value="">Select your location…</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">
                    PIN
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="• • • • • •"
                    className={`${fieldClass} tracking-[0.4em] text-center text-lg`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#E02020] hover:bg-[#B51515] active:scale-[0.98] text-white font-semibold py-3 rounded-xl transition-all text-sm mt-2"
                >
                  Sign in
                  <ArrowRight size={13} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <p className="text-center text-sm text-zinc-400 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer" className="text-[#E02020] hover:text-[#B51515] font-medium transition-colors">
            Book a demo
          </Link>
        </p>
      </div>
    </section>
  )
}
