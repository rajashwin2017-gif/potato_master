import { PageHero, SectionTitle, TextLink } from "@/components/ui"
import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({
  title: "Product Roadmap",
  description: "What's live in Potato Master today, what we're building now, and what comes next.",
  path: "/product-roadmap",
})

const stages = [
  {
    title: "Being built now",
    items: [
      ["Zebra and Brother printers", "Direct support for more label printers, with lot codes alongside allergens and use-by dates."],
      ["Corrective actions", "When a temperature or check fails, the site manager is walked through what to do and what to record."],
      ["Supplier documents", "Food safety certificates in one place, with a warning before they expire."],
      ["iOS and Android app", "A native app for site managers, alongside the browser version."],
    ],
  },
  {
    title: "Coming next",
    items: [
      ["API access", "Connect your compliance data to your POS, HR and operations tools."],
      ["HACCP plan drafts", "A first draft of a site's HACCP plan from its menu and layout, for your team to review."],
      ["Weekly readiness email", "Every site's EHO readiness score and open actions, sent to operations managers."],
      ["Food safety culture surveys", "Short pulse surveys for kitchen staff."],
    ],
  },
  {
    title: "Ideas we like",
    items: [
      ["Allergen page for diners", "A public page for each location with the allergens in the current menu."],
      ["Catering and events", "Routines for off-site and temporary kitchens."],
      ["Anonymous reporting", "A way for staff to raise a food safety concern safely."],
      ["Waste and energy", "Tracking by site, next to compliance."],
    ],
  },
  {
    title: "Already live",
    items: [
      ["Temperature sensors", "Continuous fridge and freezer monitoring, with alerts."],
      ["Digital HACCP records", "Timestamped records in place of paper logs."],
      ["Multi-site dashboard", "Every location on one screen."],
      ["PDF export", "A full history for any site, ready for an inspection."],
      ["Allergen matrix and labels", "Allergens for every dish, printed on prep labels."],
      ["Training records", "Food hygiene certificates for each member of staff, with expiry reminders."],
    ],
  },
]

export default function ProductRoadmapPage() {
  return (
    <>
      <PageHero title="What we're building next." intro="No dates we can't keep. Just the order we're doing it in." action={null} />
      <div className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl space-y-20 sm:space-y-28">
          {stages.map((s) => (
            <section key={s.title} className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
              <SectionTitle>{s.title}</SectionTitle>
              <dl className="border-t-2 border-zinc-900">
                {s.items.map(([t, b]) => (
                  <div key={t} className="grid gap-x-8 gap-y-1 border-b border-zinc-200 py-5 sm:grid-cols-[14rem_1fr]">
                    <dt className="text-xl leading-snug font-bold">{t}</dt>
                    <dd className="text-lg leading-relaxed text-zinc-600">{b}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
          <p className="text-xl">Missing something? <TextLink href="/contact">Tell us what you need</TextLink></p>
        </div>
      </div>
    </>
  )
}
