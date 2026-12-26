import Link from "next/link"
import { PageHero } from "@/components/ui"
import { articles } from "@/lib/articles"
import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({
  title: "UK Food Safety Guides for Restaurants",
  description: "Plain guides to EHO inspections, HACCP, Natasha's Law and fridge temperatures, written for UK restaurant groups.",
  path: "/blog",
})

export default function BlogPage() {
  return (
    <>
      <PageHero title="Food safety, in plain English." intro="Short guides to the rules UK kitchens work under." action={null} />
      <section className="px-5 py-20 sm:py-28">
        <ul className="mx-auto max-w-6xl border-t-2 border-zinc-900">
          {articles.map((a) => (
            <li key={a.slug} className="border-b border-zinc-200">
              <Link href={`/blog/${a.slug}`} className="group grid gap-x-12 gap-y-3 py-9 md:grid-cols-[11rem_1fr]">
                <span className="text-lg text-zinc-600">
                  <span className="block font-bold text-zinc-900">{a.topic}</span>
                  {a.minutes} min read
                </span>
                <span>
                  <h2 className="text-3xl leading-[1.05] font-extrabold tracking-[-0.02em] transition-colors group-hover:text-brand sm:text-4xl">{a.title}</h2>
                  <span className="mt-3 block max-w-2xl text-lg leading-relaxed text-zinc-600">{a.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
