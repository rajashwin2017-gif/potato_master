"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { blogPosts } from "@/lib/blog-data"

const categoryColors: Record<string, string> = {
  Compliance: "bg-[#E02020]/10 text-[#E02020]",
  "UK Law": "bg-blue-50 text-blue-600",
  Technology: "bg-violet-50 text-violet-600",
  Operations: "bg-amber-50 text-amber-600",
}

export default function SearchPage() {
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    const q = query.toLowerCase().trim()
    if (!q) return []
    return blogPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }, [query])

  const hasQuery = query.trim().length > 0

  return (
    <section className="bg-[#F8FAFC] min-h-[calc(100vh-72px)] px-5 py-16">
      <div className="max-w-2xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-3">Search</p>
          <h1 className="text-3xl font-bold text-[#0A2540] tracking-tight mb-3">Find what you&apos;re looking for.</h1>
          <p className="text-sm text-[#0A2540]/55">Search articles, compliance guides, and product updates.</p>
        </div>

        {/* Search input */}
        <div className="relative mb-10">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0A2540]/30 pointer-events-none" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: HACCP, allergen, EHO…"
            className="w-full bg-white border border-[#0A2540]/[0.12] rounded-2xl pl-11 pr-4 py-4 text-[#0A2540] text-[15px] placeholder-[#0A2540]/30 focus:outline-none focus:ring-2 focus:ring-[#E02020]/20 focus:border-[#E02020] transition-colors shadow-sm"
          />
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {hasQuery && results.length > 0 && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              <p className="text-xs text-[#0A2540]/40 mb-4">
                {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
              </p>
              {results.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex items-start justify-between gap-4 bg-white border border-[#0A2540]/[0.07] rounded-2xl p-5 hover:border-[#E02020]/20 transition-all"
                    style={{ boxShadow: "var(--shadow-sm)" }}
                  >
                    <div className="min-w-0">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold mb-2 ${categoryColors[post.category] ?? "bg-[#0A2540]/5 text-[#0A2540]"}`}>
                        {post.category}
                      </span>
                      <h2 className="font-semibold text-[#0A2540] text-sm leading-snug mb-1 group-hover:text-[#E02020] transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-xs text-[#0A2540]/45 leading-relaxed line-clamp-2">{post.excerpt}</p>
                      <div className="flex gap-3 mt-2 text-xs text-[#0A2540]/30">
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-[#E02020] shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          {hasQuery && results.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-center py-16"
            >
              <p className="text-2xl mb-3">🥔</p>
              <p className="font-semibold text-[#0A2540] mb-1">No results for &ldquo;{query}&rdquo;</p>
              <p className="text-sm text-[#0A2540]/45">Try a different term, or browse the <Link href="/blog" className="text-[#E02020] hover:underline">full blog</Link>.</p>
            </motion.div>
          )}

          {!hasQuery && (
            <motion.div
              key="suggestions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-xs text-[#0A2540]/40 mb-4 uppercase tracking-wide font-semibold">Suggested topics</p>
              <div className="flex flex-wrap gap-2 mb-10">
                {["HACCP", "EHO inspection", "Allergen", "Natasha's Law", "Temperature logging", "Multi-site"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-4 py-2 rounded-full border border-[#0A2540]/[0.1] bg-white text-sm text-[#0A2540]/60 hover:border-[#E02020]/30 hover:text-[#E02020] transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <p className="text-xs text-[#0A2540]/40 mb-4 uppercase tracking-wide font-semibold">Recent articles</p>
              <div className="space-y-3">
                {blogPosts.slice(0, 3).map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex items-start justify-between gap-3 bg-white border border-[#0A2540]/[0.07] rounded-xl p-4 hover:border-[#E02020]/20 transition-all"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0A2540] leading-snug group-hover:text-[#E02020] transition-colors">{post.title}</p>
                      <p className="text-xs text-[#0A2540]/35 mt-0.5">{post.date} · {post.readTime}</p>
                    </div>
                    <ArrowRight size={13} className="text-[#0A2540]/20 group-hover:text-[#E02020] transition-colors shrink-0 mt-0.5" />
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
