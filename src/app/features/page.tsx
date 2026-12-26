import type { ReactNode } from "react"
import Image from "next/image"
import { PrepLabel } from "@/components/PrepLabel"
import { GroupPanel, UnitsPanel } from "@/components/ProductPanels"
import { PageHero, TextLink } from "@/components/ui"
import { dishes } from "@/lib/dishes"
import { pageMeta } from "@/lib/site"
import { cn } from "@/lib/utils"

export const metadata = pageMeta({
  title: "HACCP, Temperature & Allergen Labelling Software",
  description:
    "Automatic fridge temperature logging, digital HACCP checklists, allergen label printing and a multi-site dashboard. Every feature in Potato Master, explained.",
  path: "/features",
})

function PhoneCrop({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex h-[32rem] justify-center overflow-hidden rounded-2xl bg-zinc-100 px-6 pt-10">
      <Image src={src} alt={alt} width={640} height={1309} sizes="320px" className="h-fit w-80 max-w-full" />
    </div>
  )
}

const groups: { id: string; title: string; media: ReactNode; items: { title: string; body: string }[] }[] = [
  {
    id: "temperatures",
    title: "Temperatures, without the clipboard",
    media: <UnitsPanel />,
    items: [
      { title: "Automatic logging", body: "Inkbird Bluetooth sensors record every fridge and freezer around the clock. Nobody writes anything down." },
      { title: "Alerts", body: "Set a safe range for each unit. When one drifts out of it, you hear about it while the food can still be saved." },
      { title: "Probe calibration", body: "Calibration checks are part of the routine, with a record of who did them and when." },
    ],
  },
  {
    id: "checks",
    title: "HACCP checks that get done",
    media: <PhoneCrop src="/app/checklist.webp" alt="An opening checklist in the app: 7 of 10 tasks complete, with checks ticked off as they are done" />,
    items: [
      { title: "Digital routines", body: "Opening checks, closing checks, deliveries and cleaning. Start from a template and change it to suit the site." },
      { title: "Named and timed", body: "Every completed task carries a name and a timestamp, so the record stands up when someone asks." },
      { title: "EHO readiness score", body: "A live score for each site, based on its routines, temperatures and outstanding tasks." },
      { title: "PDF export", body: "Pull temperature logs and HACCP records for any site and any date range." },
    ],
  },
  {
    id: "allergens",
    title: "Allergens, on every label",
    media: (
      <div className="relative h-[30rem] overflow-hidden rounded-2xl bg-brand" role="img" aria-label="Two printed prep labels with allergens in bold capitals">
        <PrepLabel dish={dishes[1]} compact className="absolute top-8 left-[7%] w-64 -rotate-3 sm:w-80" />
        <PrepLabel dish={dishes[2]} compact className="absolute right-[7%] bottom-8 w-64 rotate-2 sm:w-80" />
      </div>
    ),
    items: [
      { title: "Allergen matrix", body: "Map each dish to the 14 allergens once. Change a recipe and the next label is right." },
      { title: "Label printing", body: "Prep labels with use-by dates and emphasised allergens, from any browser to a Bluetooth printer." },
      { title: "Ready for Natasha's Law", body: "Food packed on site before it's ordered needs its name, full ingredients and emphasised allergens. That's what prints." },
    ],
  },
  {
    id: "sites",
    title: "Every site, without the drive",
    media: <GroupPanel />,
    items: [
      { title: "Multi-site dashboard", body: "Scores, alerts and missed routines for every location. Filter by site or date." },
      { title: "Clock-in and clock-out", body: "See who's on shift at each site, and who did what while they were there." },
      { title: "Xero", body: "Weekly net revenue from Xero sits next to your compliance data, so you see the whole business at once." },
    ],
  },
  {
    id: "staff",
    title: "Nothing for staff to learn",
    media: <PhoneCrop src="/app/pin.webp" alt="The staff PIN screen: a keypad and nothing else" />,
    items: [
      { title: "PIN login", body: "Staff type a PIN on any shared tablet, phone or computer. No accounts and no passwords to reset." },
      { title: "No app to install", body: "It runs in the browser, so a new site can be live in hours." },
      { title: "Just today's list", body: "Staff see the tasks in front of them and nothing else." },
    ],
  },
]

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Built for how UK restaurant groups actually operate."
        intro="Temperatures, checks, allergens and every site you run, in one place."
      />

      <div className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl space-y-24 sm:space-y-36">
          {groups.map((g, i) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <h2 id={`${g.id}-title`} className="text-4xl leading-none font-extrabold tracking-[-0.02em] sm:text-6xl">{g.title}</h2>
                <dl className="mt-10 border-t-2 border-zinc-900">
                  {g.items.map((item) => (
                    <div key={item.title} className="grid gap-x-8 gap-y-1 border-b border-zinc-200 py-5 sm:grid-cols-[13rem_1fr]">
                      <dt className="text-xl font-bold">{item.title}</dt>
                      <dd className="text-lg leading-relaxed text-zinc-600">{item.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={cn("lg:col-span-5", i % 2 === 0 && "lg:order-first")}>{g.media}</div>
            </section>
          ))}
          <p className="text-lg text-zinc-600">
            Not every feature is in every plan. <TextLink href="/pricing#compare">Compare plans</TextLink> or see <TextLink href="/product-roadmap">what&apos;s coming next</TextLink>.
          </p>
        </div>
      </div>
    </>
  )
}
