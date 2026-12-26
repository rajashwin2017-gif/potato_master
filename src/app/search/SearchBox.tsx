"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState } from "react"

export type Entry = { href: string; title: string; body: string; kind: string }

const suggestions = ["EHO", "Allergens", "Fridge", "HACCP", "Pricing"]
const normalise = (s: string) => s.toLowerCase().replace(/[’']/g, "")

export function SearchBox({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState(useSearchParams().get("q") ?? "")
  const words = normalise(query).split(/\s+/).filter(Boolean)
  const results = entries.filter((e) => {
    const text = normalise(`${e.title} ${e.body}`)
    return words.every((w) => text.includes(w))
  })

  return (
    <form role="search" action="/search" onSubmit={(e) => e.preventDefault()} className="mt-8">
      <label htmlFor="q" className="font-bold">What are you looking for?</label>
      <input
        id="q"
        name="q"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
        className="mt-2 block w-full rounded-xl border-2 border-zinc-300 px-5 py-4 text-2xl font-bold transition-colors hover:border-zinc-400 focus:border-zinc-900 focus:outline-none"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button key={s} type="button" onClick={() => setQuery(s)} className="min-h-11 rounded-full bg-zinc-100 px-4 py-2 font-semibold text-zinc-700 transition hover:bg-zinc-200 active:scale-[0.97]">{s}</button>
        ))}
      </div>

      <p aria-live="polite" className="mt-10 text-zinc-600">
        {results.length === 0 ? "Nothing matches that. Try a single word, or pick one above." : words.length ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "Everything on the site"}
      </p>
      <ul className="mt-3 border-t-2 border-zinc-900">
        {results.map((r) => (
          <li key={r.href} className="border-b border-zinc-200">
            <Link href={r.href} className="group block py-5">
              <span className="flex items-baseline justify-between gap-6">
                <span className="text-xl leading-snug font-bold transition-colors group-hover:text-brand">{r.title}</span>
                <span className="text-zinc-600">{r.kind}</span>
              </span>
              <span className="mt-1 block text-zinc-600">{r.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </form>
  )
}
