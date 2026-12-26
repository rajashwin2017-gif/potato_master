import { Suspense } from "react"
import { articles } from "@/lib/articles"
import { pageMeta } from "@/lib/site"
import { SearchBox, type Entry } from "./SearchBox"

export const metadata = pageMeta({ title: "Search", description: "Search Potato Master's features, prices and food safety guides.", path: "/search", index: false })

const entries: Entry[] = [
  { href: "/product", title: "A day with Potato Master", body: "How it works, from opening checks to close. Owners, managers, staff, hardware.", kind: "Page" },
  { href: "/features", title: "Features", body: "Temperature sensors, alerts, HACCP checklists, allergen labels, printers, multi-site dashboard, clock-in, Xero, PIN login.", kind: "Page" },
  { href: "/compliance", title: "UK compliance", body: "EHO inspection scoring, food temperatures, HACCP, Natasha's Law, Food Safety Act, due diligence.", kind: "Page" },
  { href: "/pricing", title: "Pricing", body: "Core, Pro and Enterprise plans, cost per location, contracts, hardware, onboarding.", kind: "Page" },
  { href: "/product-roadmap", title: "Roadmap", body: "What's being built: API access, mobile app, corrective actions, supplier documents.", kind: "Page" },
  { href: "/contact", title: "Contact", body: "Support, questions, partnerships and press.", kind: "Page" },
  ...articles.map((a) => ({ href: `/blog/${a.slug}`, title: a.title, body: `${a.excerpt} ${a.topic}.`, kind: "Guide" })),
]

export default function SearchPage() {
  return (
    <section className="px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-[clamp(2.75rem,7.5vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.025em]">Search.</h1>
        <Suspense><SearchBox entries={entries} /></Suspense>
      </div>
    </section>
  )
}
