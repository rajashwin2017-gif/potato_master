"use client"

import Link from "next/link"
import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"

function LineReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  return (
    <div ref={ref} style={{ overflow: "hidden", display: "block" }}>
      <motion.div
        initial={{ y: "105%" }}
        animate={inView ? { y: 0 } : {}}
        transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

function WordmarkReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const style: React.CSSProperties = {
    fontSize: "clamp(2.5rem, 20vw, 38rem)",
    letterSpacing: "-0.01em",
    whiteSpace: "nowrap",
    textAlign: "center",
    width: "100%",
  }
  return (
    <div ref={ref} style={{ width: "100%", overflow: "hidden" }}>
      <p className="text-white font-display leading-[0.88] uppercase" style={style}>
        <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}>
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            Potato
          </motion.span>
        </span>
        {" "}
        <span style={{ display: "inline-block", overflow: "hidden", verticalAlign: "bottom" }}>
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "110%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Master
          </motion.span>
        </span>
      </p>
    </div>
  )
}

const navLinks = [
  { href: "/product",  label: "Product" },
  { href: "/features", label: "Features" },
  { href: "/pricing",  label: "Pricing" },
  { href: "/contact",  label: "Contact" },
]

export default function Footer() {
  return (
    <footer className="bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-10 sm:pt-14">

        {/* Tagline */}
        <div
          className="text-white leading-[1.05] mb-5"
          style={{
            fontFamily: "var(--font-inter)",
            fontWeight: 500,
            fontSize: "clamp(1.8rem, 4.5vw, 4rem)",
          }}
        >
          <LineReveal>Let&apos;s get you</LineReveal>
          <LineReveal delay={0.08}>compliant.</LineReveal>
        </div>

        {/* CTAs + nav */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8 sm:mb-12">
          <motion.div
            className="flex items-center gap-3 flex-wrap"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/25 hover:bg-white hover:text-black text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300"
            >
              Book a demo <ArrowRight size={13} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/10 hover:border-white/30 text-white/40 hover:text-white/80 text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300"
            >
              Contact us <span className="ml-0.5">@</span>
            </Link>
          </motion.div>

          <motion.nav
            className="flex flex-col items-start sm:items-end gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-white/35 hover:text-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </motion.nav>
        </div>
      </div>

      {/* Full-width wordmark - word-by-word reveal */}
      <WordmarkReveal />

      {/* Bottom bar */}
      <div className="border-t border-white/[0.07] px-6 sm:px-12 py-4 mt-2 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-xs text-white/25">© {new Date().getFullYear()} Potato Master Ltd. All rights reserved.</p>
        <p className="text-xs text-white/25">Built for UK food businesses</p>
      </div>
    </footer>
  )
}
