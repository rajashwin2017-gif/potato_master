import type { ReactNode } from "react"
import Image from "next/image"
import { FridgeDemo } from "@/components/demos/FridgeDemo"
import { InspectionDemo } from "@/components/demos/InspectionDemo"
import { LabelDemo } from "@/components/demos/LabelDemo"
import { SiteBoard } from "@/components/demos/SiteBoard"
import { PhoneStrip } from "@/components/PhoneStrip"
import { DemoButton, JsonLd, SectionTitle, TextLink } from "@/components/ui"
import { plans } from "@/lib/pricing"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const features: { title: string; body: string; demo: ReactNode; link: [string, string] }[] = [
  {
    title: "Fridges log themselves.",
    body: "Sensors record every reading and alert you when a unit drifts out of range. Go on, leave the door open.",
    demo: <FridgeDemo />,
    link: ["Temperatures that matter", "/compliance#temperatures"],
  },
  {
    title: "Labels print in the kitchen.",
    body: "Pick a dish. The allergens and use-by date are already on it, ready for Natasha's Law.",
    demo: <LabelDemo />,
    link: ["How allergen labels work", "/features#allergens"],
  },
]

// `bg` matches each logo's own background so it fills its tile. Wide logos take two columns: keep
// three wide and six square, in this order, and the rows stay full at both three and six columns.
const clients: { name: string; src: string; bg: string; wide?: "padded" | "full" }[] = [
  { name: "King Wing Fried Chicken", src: "/logos/king-wing.webp", bg: "#fdfdfd" },
  { name: "Grill Shack", src: "/logos/grill-shack.webp", bg: "#000", wide: "padded" },
  { name: "Smash Republic", src: "/logos/smash-republic-sq.webp", bg: "#fefefe" },
  { name: "Chilo's", src: "/logos/chilos-burger.webp", bg: "#1a100c", wide: "full" },
  { name: "Pizza 2 Night", src: "/logos/pizza-2-night.webp", bg: "#000", wide: "padded" },
  { name: "Zia Pizza", src: "/logos/zia-pizza-sq.webp", bg: "#0e1724" },
  { name: "Curry Bowl Co.", src: "/logos/curry-bowl-sq.webp", bg: "#051804" },
  { name: "The Lamb on the Strand", src: "/logos/lamb.webp", bg: "#0f1925" },
  { name: "The Ship Inn", src: "/logos/ship-inn.webp", bg: "#0e1724" },
]

// Real customer quotes only. The section stays hidden while this is empty.
const reviews: { quote: string; name: string; business: string }[] = []

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  url: site.url,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any web browser",
  description: "Food safety software for UK restaurant groups: temperature monitoring, HACCP checks and allergen labels.",
  publisher: { "@id": `${site.url}/#organization` },
  offers: plans.flatMap((p) =>
    p.price
      ? [{
          "@type": "Offer",
          name: p.name,
          price: p.price.contract,
          priceCurrency: "GBP",
          url: `${site.url}/pricing`,
          description: `${p.summary} Per location, per month, on a 12-month contract.`,
        }]
      : [],
  ),
}

export default function Home() {
  return (
    <>
      <JsonLd data={productJsonLd} />

      <section className="on-dark relative isolate px-5 pt-14 text-white sm:pt-16">
        {/* The red ends partway down the photo */}
        <div aria-hidden className="absolute inset-x-0 top-0 bottom-32 -z-10 bg-brand sm:bottom-52" />
        <div className="mx-auto max-w-6xl">
          <h1 className="text-[clamp(3rem,7.2vw,5.5rem)] leading-[0.94] font-extrabold tracking-[-0.03em]">
            Food safety software for UK restaurant groups.
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
            <p className="max-w-2xl text-xl leading-snug text-balance lg:text-2xl">
              Temperatures, HACCP checks and allergen labels for every kitchen, on one screen. Ready when an inspector walks in.
            </p>
            <div data-demo-cta className="shrink-0"><DemoButton /></div>
          </div>

          <div className="relative mt-10 lg:h-[37rem]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-video lg:aspect-auto lg:h-full">
              <Image
                src="/hero-kitchen.webp"
                alt="A chef checking a tablet in a busy restaurant kitchen"
                width={1280}
                height={720}
                sizes="(min-width: 1192px) 1440px, 125vw"
                preload
                className="size-full object-cover object-[38%_20%] lg:absolute lg:top-0 lg:right-0 lg:h-[116%] lg:w-[125%] lg:max-w-none lg:object-center"
              />
            </div>
            <SiteBoard className="relative mx-3 -mt-24 sm:mx-8 sm:-mt-40 lg:absolute lg:top-1/2 lg:right-6 lg:mx-0 lg:mt-0 lg:w-[42rem] xl:w-[46rem] lg:-translate-y-1/2" />
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle intro="Per location, per month, on a 12-month contract. No setup fees.">Our prices.</SectionTitle>
          <ul className="mt-10 border-t-2 border-zinc-900">
            {plans.map((p) => (
              <li key={p.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-8 gap-y-1 border-b border-zinc-200 py-6 md:grid-cols-[12rem_1fr_auto]">
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className="order-last col-span-2 text-lg text-zinc-600 md:order-none md:col-span-1">{p.summary}</p>
                <p className="text-right">
                  <span className="text-4xl font-extrabold tracking-tight text-brand tabular-nums sm:text-5xl">{p.price ? `£${p.price.contract}` : "Custom"}</span>
                  {p.price && <span className="block text-zinc-600">or £{p.price.rolling} rolling</span>}
                </p>
              </li>
            ))}
          </ul>
          <TextLink href="/pricing" className="mt-6">Compare plans</TextLink>
        </div>
      </section>

      <section className="px-5 pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle>Kitchens we keep safe.</SectionTitle>
          <ul className="mt-10 grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-6">
            {clients.map((c) => (
              <li
                key={c.name}
                style={{ backgroundColor: c.bg }}
                className={cn("relative overflow-hidden rounded-xl border border-zinc-200", c.wide ? "col-span-2" : "aspect-square")}
              >
                <Image
                  src={c.src}
                  alt={c.name}
                  fill
                  sizes={c.wide ? "(min-width: 768px) 380px, 66vw" : "(min-width: 768px) 190px, 33vw"}
                  className={c.wide === "full" ? "object-cover" : cn("object-contain", c.wide && "p-[6%]")}
                />
              </li>
            ))}
          </ul>

          {reviews.length > 0 && (
            <ul className="mt-16 grid gap-12 md:grid-cols-2">
              {reviews.map((r) => (
                <li key={r.name}>
                  <blockquote className="text-2xl leading-snug">“{r.quote}”</blockquote>
                  <p className="mt-3 text-zinc-600">{r.name}, {r.business}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="on-dark overflow-hidden bg-brand px-5 py-20 text-white sm:py-32">
        <div className="mx-auto max-w-6xl">
          <InspectionDemo>
            <h2 className="text-4xl leading-none font-extrabold tracking-[-0.02em] sm:text-6xl lg:text-[2.6rem] xl:text-[3.25rem]">Inspectors rarely ring ahead.</h2>
            <p className="mt-5 text-lg leading-relaxed sm:text-xl">
              So the records are ready every day. Pick a question to see the answer. Any site and any dates, exported as a PDF.
            </p>
          </InspectionDemo>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-32">
        <div className="mx-auto max-w-6xl space-y-20 sm:space-y-32">
          {features.map((f, i) => (
            <div key={f.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className={cn("lg:col-span-4", i % 2 === 0 && "lg:order-2")}>
                <h2 className="text-4xl leading-none font-extrabold tracking-[-0.02em] sm:text-5xl">{f.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-zinc-600">{f.body}</p>
                <TextLink href={f.link[1]} className="mt-4">{f.link[0]}</TextLink>
              </div>
              <div className="min-w-0 lg:col-span-8">{f.demo}</div>
            </div>
          ))}
          <p className="text-zinc-600">Every demo on this page uses example sites, names and readings.</p>
        </div>
      </section>

      <PhoneStrip />
    </>
  )
}
