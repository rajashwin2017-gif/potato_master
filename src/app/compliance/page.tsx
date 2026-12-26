import { PageHero, SectionTitle, TextLink } from "@/components/ui"
import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({
  title: "UK Food Safety & HACCP Compliance Software",
  description:
    "How Potato Master supports HACCP, EHO inspections, Natasha's Law and Food Safety Act due diligence, with the key UK food temperatures in one place.",
  path: "/compliance",
})

const scored = [
  {
    area: "How food is handled",
    looks: "Preparation, cooking, reheating, cooling and storage.",
    us: "Live fridge temperatures, cooking and reheating checks, and labels with use-by dates.",
  },
  {
    area: "The state of the building",
    looks: "Cleanliness, layout, lighting, ventilation, pest control and equipment.",
    us: "Cleaning and opening routines with a name on each one. The scrubbing is still yours.",
  },
  {
    area: "How safety is managed",
    looks: "Your system, your training and the records that prove you follow it.",
    us: "This is where we do most of the work: HACCP records, named sign-offs, and PDF export for any date range.",
  },
]

const laws = [
  {
    name: "HACCP",
    source: "Article 5, Regulation (EC) 852/2004",
    law: "Food businesses must run a permanent procedure based on HACCP principles, and keep records that show it works.",
    us: "Routines are built around your control points: limits, checks, what happened when one failed, and who signed it off.",
  },
  {
    name: "Natasha's Law",
    source: "Food Information (Amendment) (England) Regulations 2019 and its equivalents across the UK, in force since 1 October 2021",
    law: "Food packed on site before it's ordered needs a label with its name and full ingredients, allergens emphasised.",
    us: "The label prints from your allergen matrix, so the kitchen isn't retyping ingredients during prep.",
  },
  {
    name: "Food Safety Act 1990",
    source: "Section 21, due diligence",
    law: "It's a defence to show you took all reasonable precautions and exercised all due diligence. That takes evidence.",
    us: "Every check and reading is timestamped when it happens, not filled in at the end of the week.",
  },
]

export default function CompliancePage() {
  return (
    <>
      <PageHero
        title="Built for UK food law. Not adapted from elsewhere."
        intro="HACCP, EHO inspections, Natasha's Law and the Food Safety Act, covered in one system."
      />

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle intro="Your food hygiene rating comes from three areas. Here is what each one means, and how much of it software can honestly help with.">
            What the inspector scores.
          </SectionTitle>
          <div className="mt-12 border-t-2 border-zinc-900">
            {scored.map((s) => (
              <div key={s.area} className="grid gap-x-12 gap-y-4 border-b border-zinc-200 py-8 md:grid-cols-[1fr_1fr_1.2fr]">
                <h3 className="text-2xl leading-tight font-bold">{s.area}</h3>
                <p className="text-lg leading-relaxed text-zinc-600"><span className="block font-bold text-zinc-900">They look at</span>{s.looks}</p>
                <p className="text-lg leading-relaxed text-zinc-600"><span className="block font-bold text-brand">We help with</span>{s.us}</p>
              </div>
            ))}
          </div>
          <TextLink href="/blog/what-eho-inspectors-look-for" className="mt-6">Read the full inspection guide</TextLink>
        </div>
      </section>

      <section id="temperatures" className="bg-zinc-100 px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle intro="The numbers every kitchen works to, from the hob down to the freezer.">Temperatures that matter.</SectionTitle>
          <div className="mt-12 overflow-hidden rounded-2xl">
            <Temp value="70°C" title="Cook to the core" body="Hold for two minutes. 75°C for 30 seconds does the same job." />
            <Temp value="63°C" title="Hot holding" body="Keep hot food at or above this. It can drop below once, for up to two hours." last />
            <div className="bg-brand px-6 py-14 text-white sm:px-10 sm:py-24">
              <p className="text-4xl leading-none font-extrabold tracking-[-0.02em] sm:text-6xl">The danger zone</p>
              <p className="mt-4 max-w-xl text-xl leading-snug">Between 8°C and 63°C bacteria can multiply. Everything in your HACCP plan is about keeping food out of here.</p>
            </div>
            <Temp value="8°C" title="The legal limit for chilled food" body="The law in England, Wales and Northern Ireland, and recommended in Scotland. On display, food can go above it once, for up to four hours." />
            <Temp value="5°C" title="Where to set your fridges" body="The official advice is 5°C or below. It leaves you room before you hit the limit." />
            <Temp value="-18°C" title="Freezers" body="The usual setting for frozen storage." last />
          </div>
          <p className="mt-6 text-zinc-600">
            Based on official GOV.UK guidance on{" "}
            <a className="font-semibold text-zinc-900 underline decoration-brand decoration-2 underline-offset-4 hover:text-brand" href="https://www.gov.uk/food-hygiene-businesses/cooking">cooking</a> and{" "}
            <a className="font-semibold text-zinc-900 underline decoration-brand decoration-2 underline-offset-4 hover:text-brand" href="https://www.gov.uk/food-hygiene-businesses/chilling-and-freezing">chilling</a>. Scotland has its own rules for some of these.
          </p>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle>The law, and where we fit.</SectionTitle>
          <div className="mt-12 border-t-2 border-zinc-900">
            {laws.map((l) => (
              <article key={l.name} className="grid gap-x-12 gap-y-4 border-b border-zinc-200 py-10 md:grid-cols-[1fr_1.6fr]">
                <div>
                  <h3 className="text-3xl leading-none font-extrabold tracking-[-0.02em]">{l.name}</h3>
                  <p className="mt-2 text-zinc-600">{l.source}</p>
                </div>
                <div className="space-y-3 text-lg leading-relaxed">
                  <p className="text-xl leading-snug font-semibold">{l.law}</p>
                  <p className="text-zinc-600">{l.us}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-zinc-600">
            Potato Master helps you run and prove a food safety system. It doesn&apos;t replace your legal responsibilities or advice from your local authority.
          </p>
        </div>
      </section>
    </>
  )
}

function Temp({ value, title, body, last = false }: { value: string; title: string; body: string; last?: boolean }) {
  return (
    <div className="bg-white px-6 sm:px-10">
      <div className={`grid items-center gap-x-10 gap-y-2 py-7 md:grid-cols-[15rem_1fr_1.3fr] ${last ? "" : "border-b border-zinc-200"}`}>
        <p className="text-6xl leading-none font-extrabold tracking-[-0.03em] tabular-nums sm:text-7xl">{value}</p>
        <h3 className="text-2xl leading-tight font-bold">{title}</h3>
        <p className="text-lg leading-relaxed text-zinc-600">{body}</p>
      </div>
    </div>
  )
}
