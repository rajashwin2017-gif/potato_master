"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { Check, ArrowRight } from "lucide-react"

export default function ThankYouPage() {
  return (
    <section className="min-h-[calc(100vh-72px)] bg-[#F8FAFC] flex items-center justify-center px-5 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-2xl border border-[#0A2540]/[0.07] p-12 text-center max-w-md w-full"
        style={{ boxShadow: "var(--shadow-md)" }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 18 }}
          className="w-16 h-16 rounded-full bg-[#E02020] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#E02020]/30"
        >
          <Check size={28} strokeWidth={2.5} className="text-white" />
        </motion.div>

        <h1 className="text-2xl font-bold text-[#0A2540] tracking-tight mb-3">Demo request received</h1>
        <p className="text-[#0A2540]/60 leading-relaxed text-sm mb-8">
          We&apos;ll be in touch within one business day to arrange a time.
        </p>

        <div className="space-y-3">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 bg-[#E02020] hover:bg-[#B51515] text-white font-semibold py-3 rounded-xl transition-all text-sm"
          >
            Back to home <ArrowRight size={13} />
          </Link>
          <Link
            href="/product"
            className="flex items-center justify-center gap-2 text-sm text-[#0A2540]/60 hover:text-[#0A2540] transition-colors py-2"
          >
            Explore the platform while you wait
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
