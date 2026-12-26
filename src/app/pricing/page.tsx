import { Fragment } from "react"
import { Check, Plus } from "lucide-react"
import { JsonLd, PageHero, SectionTitle, TextLink } from "@/components/ui"
import { comparison, plans } from "@/lib/pricing"
import { pageMeta } from "@/lib/site"
import { PlanPicker } from "./PlanPicker"

export const metadata = pageMeta({
  title: "Restaurant Compliance Software Pricing",
  description:
    "Potato Master costs £49 or £89 per location per month on a 12-month contract, or £99 and £179 rolling. No setup fees. Compare plans and work out your total.",
  path: "/pricing",
})

const faqs = [
  { q: "What's the difference between the two prices?", a: "Commitment. On a 12-month contract, billed monthly, Core is £49 and Pro is £89 per location. Rolling monthly has no commitment and costs £99 and £179." },
  { q: "Do we need to buy hardware separately?", a: "Yes. Temperature sensors and Bluetooth label printers are bought separately. We tell you which models work and help you connect them during onboarding." },
  { q: "How long does onboarding take?", a: "Most sites go live in a few hours. On one call we set up your locations, connect the sensors and pair the printers together." },
  { q: "Do staff need their own accounts or devices?", a: "No. Staff log in with a PIN on any shared tablet, phone or computer with a browser. There's no app to download and no limit on staff." },
  { q: "Which plan does a group need?", a: "Pro. Core has a dashboard for one site. Pro puts every site on one screen and adds allergen labels, clock-in, reporting and Xero." },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "string") return <span className="text-zinc-700">{value}</span>
  if (value) return <Check size={22} strokeWidth={3} aria-label="Included" className="mx-auto text-brand" />
  return <span className="text-zinc-500"><span aria-hidden>–</span><span className="sr-only">Not included</span></span>
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <PageHero title="Simple pricing, no hidden fees." intro="One price per location. No setup fees. Commit for a year and pay about half." action={null} />

      <section className="px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl"><PlanPicker /></div>
      </section>

      <section id="compare" className="px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionTitle>Compare plans.</SectionTitle>
          <div className="mt-10">
            <table className="w-full table-fixed text-sm sm:text-lg">
              <thead>
                <tr className="border-b-2 border-zinc-900">
                  <th scope="col" className="w-[34%] py-4 text-left sm:w-2/5"><span className="sr-only">Feature</span></th>
                  {plans.map((p) => <th key={p.name} scope="col" className="px-1 py-4 text-center text-sm font-extrabold sm:px-3 sm:text-xl">{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparison.map((g) => (
                  <Fragment key={g.group}>
                    <tr><th scope="colgroup" colSpan={4} className="pt-10 pb-3 text-left text-xl font-bold sm:text-2xl">{g.group}</th></tr>
                    {g.rows.map((r) => (
                      <tr key={r.label} className="border-t border-zinc-200">
                        <th scope="row" className="py-3.5 pr-2 text-left font-normal text-zinc-700 sm:pr-4">{r.label}</th>
                        {r.values.map((v, i) => <td key={i} className="relative px-1 py-3.5 text-center sm:px-3"><Cell value={v} /></td>)}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-5 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <SectionTitle>Before you ask.</SectionTitle>
          <div>
            <div className="border-t-2 border-zinc-900">
              {faqs.map((f) => (
                <details key={f.q} name="faq" className="group border-b border-zinc-200">
                  <summary className="flex list-none items-center justify-between gap-6 py-5 text-xl font-bold transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus size={22} strokeWidth={2.5} aria-hidden className="shrink-0 transition-transform duration-300 ease-out-expo group-open:rotate-45" />
                  </summary>
                  <p className="max-w-2xl pb-6 text-lg leading-relaxed text-zinc-600">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-lg text-zinc-600">Something else? <TextLink href="/contact">Ask us</TextLink></p>
          </div>
        </div>
      </section>
    </>
  )
}
