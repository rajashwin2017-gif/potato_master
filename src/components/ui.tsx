import type { ReactNode } from "react"
import Link from "next/link"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export function DemoButton({ tone = "white", className, children = "Book a 30-minute demo" }: { tone?: "white" | "red"; className?: string; children?: ReactNode }) {
  return (
    <a
      href={site.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-block shrink-0 whitespace-nowrap rounded-full px-8 py-4 text-lg font-bold transition active:scale-[0.98]",
        tone === "white" ? "bg-white text-brand-dark hover:bg-zinc-900 hover:text-white" : "bg-brand text-white hover:bg-brand-dark",
        className,
      )}
    >
      {children}
      <span className="sr-only"> (opens Calendly in a new tab)</span>
    </a>
  )
}

export function TextLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={cn("inline-block py-1 font-semibold text-zinc-900 underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand", className)}
    >
      {children}
    </Link>
  )
}

/** Red opening band shared by every main page. `data-demo-cta` tells the nav a demo button is already on screen. */
export function PageHero({ title, intro, action, children }: { title: ReactNode; intro: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return (
    <section className="on-dark bg-brand px-5 pt-14 pb-16 text-white sm:pt-20 sm:pb-20">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-5xl text-[clamp(2.75rem,7.5vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.025em]">{title}</h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <p className="max-w-xl text-xl leading-snug sm:text-2xl">{intro}</p>
          {action === undefined ? (
            <div data-demo-cta className="shrink-0"><DemoButton /></div>
          ) : action}
        </div>
        {children}
      </div>
    </section>
  )
}

export function SectionTitle({ children, intro, className }: { children: ReactNode; intro?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="max-w-4xl text-4xl leading-none font-extrabold tracking-[-0.02em] text-zinc-900 sm:text-6xl">{children}</h2>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600">{intro}</p>}
    </div>
  )
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
}
