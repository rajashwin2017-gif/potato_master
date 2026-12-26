import type { ReactNode } from "react"

/** A short full-page message: confirmations, sign-in help, errors. */
export function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="px-5 py-24 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-4xl text-[clamp(2.75rem,7.5vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.025em]">{title}</h1>
        <div className="mt-6 max-w-xl space-y-6 text-xl leading-relaxed text-zinc-600">{children}</div>
      </div>
    </section>
  )
}
