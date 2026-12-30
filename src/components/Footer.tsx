import Link from "next/link"
import { DemoButton } from "@/components/ui"
import { site } from "@/lib/site"

const groups = [
  { title: "Product", links: [["How it works", "/product"], ["Features", "/features"], ["Compliance", "/compliance"], ["Pricing", "/pricing"], ["Roadmap", "/product-roadmap"]] },
  { title: "Company", links: [["About", "/about"], ["Guides", "/blog"], ["Contact", "/contact"], ["Sign in", "/sign-in"]] },
]

export default function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-zinc-950 text-white">
      <div className="px-5 pt-20 sm:pt-28">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_auto] md:gap-24">
          <div>
            <p className="text-5xl leading-none font-extrabold tracking-[-0.02em] sm:text-7xl">Let&apos;s get you compliant.</p>
            <div data-demo-cta className="mt-10 w-fit">
              <DemoButton className="hover:bg-brand" />
            </div>
          </div>
          <nav aria-label="Footer" className="flex gap-16 sm:gap-20">
            {groups.map((g) => (
              <div key={g.title}>
                <h2 className="font-bold">{g.title}</h2>
                <ul className="mt-2">
                  {g.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="inline-block py-1.5 text-zinc-400 transition-colors hover:text-white">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      <p aria-hidden className="mt-16 text-center text-[13.9vw] leading-[0.95] font-extrabold tracking-[-0.025em] whitespace-nowrap text-brand select-none sm:mt-24">
        Potato Master
      </p>

      <div className="border-t border-white/15 px-5">
        <div className="mx-auto flex max-w-6xl flex-col gap-x-8 gap-y-2 py-6 text-sm text-zinc-400 sm:flex-row sm:items-center">
          <p className="sm:mr-auto">© {new Date().getFullYear()} MASTEROPS TECHNOLOGIES LTD. Built for UK food businesses.</p>
          <a href={`mailto:${site.email}`} className="py-1 transition-colors hover:text-white">{site.email}</a>
          <Link href="/privacy" className="py-1 transition-colors hover:text-white">Privacy</Link>
          <Link href="/terms" className="py-1 transition-colors hover:text-white">Terms</Link>
        </div>
      </div>
    </footer>
  )
}
