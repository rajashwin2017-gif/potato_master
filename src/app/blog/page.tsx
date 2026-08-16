"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { FadeIn } from "@/components/FadeIn"
import { blogPosts, categories, type Category } from "@/lib/blog-data"

const categoryColors: Record<string, string> = {
  Compliance: "bg-[#E02020]/10 text-[#E02020]",
  "UK Law": "bg-blue-50 text-blue-600",
  Technology: "bg-violet-50 text-violet-600",
  Operations: "bg-amber-50 text-amber-600",
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${categoryColors[category] ?? "bg-[#0A2540]/5 text-[#0A2540]"}`}>
      {category}
    </span>
  )
}

export default function BlogPage() {
  const [active, setActive] = useState<Category>("All")

  const featured = blogPosts.find((p) => p.featured)
  const filtered = blogPosts.filter((p) => {
    const matchesCategory = active === "All" || p.category === active
    return !p.featured && matchesCategory
  })

  const [email, setEmail] = useState("")
  const [subDone, setSubDone] = useState(false)

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    setSubDone(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-white py-16 px-5 border-b border-[#0A2540]/[0.07]">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">The Potato Master Blog</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[#0A2540] tracking-tight leading-tight mb-4">
              Food safety. UK compliance. Done right.
            </h1>
            <p className="text-[#0A2540]/60 text-base leading-relaxed max-w-xl mx-auto">
              Practical UK food safety guidance, straight to the point.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Featured post */}
      {featured && active === "All" && (
        <section className="bg-[#0A2540] px-5 py-14">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <p className="text-white/45 text-xs font-semibold uppercase tracking-widest mb-5">Featured article</p>
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-8 md:p-10 grid md:grid-cols-[1fr_auto] gap-8 items-start">
                <div>
                  <CategoryBadge category={featured.category} />
                  <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-snug mt-4 mb-3">
                    {featured.title}
                  </h2>
                  <p className="text-white/55 leading-relaxed mb-5 text-sm">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-white/35">
                    <span>{featured.date}</span>
                    <span>·</span>
                    <span>{featured.readTime}</span>
                  </div>
                </div>
                <div className="shrink-0 self-end md:self-center">
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-2 bg-[#E02020] hover:bg-[#B51515] text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-all shadow-md shadow-[#E02020]/30 whitespace-nowrap"
                  >
                    Read article <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Category filter + grid */}
      <section className="bg-[#F8FAFC] py-16 px-5">
        <div className="max-w-5xl mx-auto">

          {/* Filter pills */}
          <FadeIn className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  active === cat
                    ? "bg-[#E02020] text-white border-[#E02020] shadow-sm"
                    : "bg-white text-[#0A2540]/60 border-[#0A2540]/[0.1] hover:border-[#E02020]/30 hover:text-[#E02020]"
                }`}
              >
                {cat}
              </button>
            ))}
          </FadeIn>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/blog/${post.slug}`} className="group block bg-white rounded-2xl border border-[#0A2540]/[0.07] p-6 h-full hover:border-[#E02020]/20 transition-all" style={{ boxShadow: "var(--shadow-sm)" }}>
                  <CategoryBadge category={post.category} />
                  <h2 className="font-bold text-[#0A2540] text-[15px] leading-snug mt-3 mb-2 group-hover:text-[#E02020] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-xs text-[#0A2540]/55 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#0A2540]/[0.06]">
                    <div className="flex items-center gap-2 text-xs text-[#0A2540]/35">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <ArrowRight size={12} className="text-[#E02020] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-[#0A2540]/40 text-sm">
              No articles in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-[#0A2540] py-20 px-5">
        <FadeIn>
          <div className="max-w-lg mx-auto text-center">
            <p className="text-[#E02020] text-xs font-semibold uppercase tracking-widest mb-4">Newsletter</p>
            <h2 className="text-2xl font-bold text-white tracking-tight mb-3">Stay ahead of UK food law changes.</h2>
            <p className="text-white/50 text-sm mb-7 leading-relaxed">
              New articles, regulatory updates, and product news - in your inbox. No spam, unsubscribe any time.
            </p>

            {subDone ? (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white font-semibold text-sm"
              >
                You&apos;re on the list. Welcome aboard.
              </motion.p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm mx-auto">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.co.uk"
                  className="flex-1 bg-white/[0.07] border border-white/[0.1] text-white placeholder-white/35 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E02020]/40 focus:border-[#E02020]/60 transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#E02020] hover:bg-[#B51515] text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all shrink-0 shadow-md shadow-[#E02020]/25"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </section>
    </>
  )
}
