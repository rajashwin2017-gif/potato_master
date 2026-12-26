import { ScreenCard } from "@/components/ProductPanels"
import { PageHero, SectionTitle, TextLink } from "@/components/ui"
import { pageMeta } from "@/lib/site"
import { cn } from "@/lib/utils"

export const metadata = pageMeta({
  title: "Restaurant Compliance & Operations Platform",
  description:
    "A day with Potato Master, from opening checks to close. See what kitchen staff do, what the system records and what owners see across every site.",
  path: "/product",
})

// `auto` marks the moments nobody in the kitchen had to do anything
const day = [
  { time: "07:00", title: "The first person in types their PIN", body: "Opening checks are waiting on the shared tablet. Fridges, probes, surfaces, date labels. Each tick saves a name and a time.", screen: { site: "The Crown", title: "Opening checks, 8 of 8", detail: "Signed off by Marcus at 07:12" } },
  { time: "09:15", title: "Deliveries arrive", body: "Log the supplier and the temperature at the door. Anything too warm gets recorded and sent back.", screen: { site: "The Crown", title: "Fish delivery, 1.9°C", detail: "Accepted by Marcus at 09:18" } },
  { time: "10:30", title: "Prep gets labelled", body: "Pick the dish and print. The use-by date and allergens come from your matrix, not from memory.", screen: { site: "Allergen matrix", title: "Chicken Caesar wrap", detail: "Eggs, fish, gluten, milk, mustard" } },
  { time: "13:40", title: "Someone leaves the walk-in open", body: "It's the middle of service. The sensor sees the temperature climb and sends an alert while the food is still safe.", screen: { site: "The Crown", title: "Walk-in fridge, 5.4°C", detail: "Alert at 13:40. Back in range at 14:05" }, auto: true },
  { time: "16:00", title: "An EHO walks in", body: "Nobody scrambles, because the records are already there. Choose the site and the dates, then export the PDF.", screen: { site: "The Crown", title: "HACCP records, last 30 days", detail: "Exported as a PDF" } },
  { time: "23:10", title: "Close down", body: "Closing checks, then clock out. The sensors carry on through the night.", screen: { site: "The Crown", title: "Closing checks, 10 of 10", detail: "Signed off by Sophie at 23:08" } },
]

const roles = [
  { role: "Owners and directors", body: "See the state of every kitchen without being in any of them: scores, alerts and missed checks, on whatever device you have with you." },
  { role: "Operations managers", body: "Set the routines, chase the gaps, and pull evidence for any site and any date range." },
  { role: "Site managers and chefs", body: "Type a PIN, see today's list, do it, print labels. No account and no app." },
]

export default function ProductPage() {
  return (
    <>
      <PageHero title="A day with Potato Master." intro="What happens in the kitchen, and what you see from wherever you are." />

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div aria-hidden className="hidden gap-x-12 pb-4 font-bold lg:grid lg:grid-cols-[11rem_1fr_21rem]">
            <span className="col-start-2">In the kitchen</span>
            <span className="text-brand">On your screen</span>
          </div>
          <ol className="border-t-2 border-zinc-900">
            {day.map((d) => (
              <li key={d.time} className={cn("grid gap-x-12 gap-y-3 border-b border-zinc-200 py-10 lg:grid-cols-[11rem_1fr_21rem]", d.auto && "-mx-5 border-0 bg-brand px-5 text-white lg:-mx-8 lg:rounded-2xl lg:px-8")}>
                <time className="text-5xl leading-none font-extrabold tracking-[-0.03em] tabular-nums sm:text-6xl">{d.time}</time>
                <div>
                  <h2 className="text-2xl leading-tight font-bold sm:text-3xl">{d.title}</h2>
                  <p className={cn("mt-2 max-w-xl text-lg leading-relaxed", d.auto ? "text-white" : "text-zinc-600")}>{d.body}</p>
                </div>
                <div className="self-start max-lg:mt-2">
                  <p className={cn("mb-2 font-bold lg:sr-only", d.auto ? "text-white" : "text-brand")}>On your screen</p>
                  <ScreenCard {...d.screen} alert={d.auto} />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-zinc-600">An example day, with example names and readings.</p>
        </div>
      </section>

      <section className="bg-zinc-100 px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionTitle>Three jobs, one system.</SectionTitle>
          <dl className="border-t-2 border-zinc-900">
            {roles.map((r) => (
              <div key={r.role} className="border-b border-zinc-300 py-6">
                <dt className="text-2xl font-bold">{r.role}</dt>
                <dd className="mt-1 text-lg leading-relaxed text-zinc-600">{r.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionTitle>What goes in the kitchen.</SectionTitle>
          <div>
            <dl className="border-t-2 border-zinc-900">
              {[
                ["Temperature sensors", "Inkbird Bluetooth sensors, one for each fridge or freezer you want watched."],
                ["A label printer", "A compatible Bluetooth model. It prints straight from the browser."],
                ["Any screen", "A shared tablet works well, and so does whatever is already on the pass."],
              ].map(([t, b]) => (
                <div key={t} className="border-b border-zinc-200 py-6">
                  <dt className="text-2xl font-bold">{t}</dt>
                  <dd className="mt-1 text-lg leading-relaxed text-zinc-600">{b}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-lg text-zinc-600">
              You buy the hardware yourself. We tell you which models work and help you connect them. <TextLink href="/features">See every feature</TextLink>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
