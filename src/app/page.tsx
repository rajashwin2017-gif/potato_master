import Link from "next/link"
import Image from "next/image"
import { AppShowcase } from "@/components/AppShowcase"
import { ViewportVideo } from "@/components/ViewportVideo"

const prices = [
  { plan: "Core",       price: "£49",    rolling: "£99 rolling",  body: "Checklists and temperature alerts for one site." },
  { plan: "Pro",        price: "£89",    rolling: "£179 rolling", body: "Every site on one screen, plus allergen labels." },
  { plan: "Enterprise", price: "Custom", rolling: null,           body: "For large chains and franchises." },
]

const features = [
  { title: "Fridges log themselves.",     body: "Sensors record temperatures and alert you when a unit drifts out of range.", video: "/videos/kitchen-02.mp4", label: "A temperature reading passing on a phone" },
  { title: "Labels print in the kitchen.", body: "Allergens and use-by dates, ready for Natasha's Law.",                      video: "/videos/kitchen-05.mp4", label: "A prep label coming out of a label printer" },
  { title: "See every site from anywhere.", body: "HACCP checks, scores and missed tasks, with names and times.",             video: "/videos/kitchen-03.mp4", label: "A manager checking all sites on a laptop" },
]

const clients = [
  { name: "King Wing Fried Chicken", src: "/logos/king-wing.webp" },
  { name: "Smash Republic",          src: "/logos/smash-republic-sq.webp" },
  { name: "Chilo's Burgers",         src: "/logos/chilos.webp" },
  { name: "Zia Pizza",               src: "/logos/zia-pizza-sq.webp" },
  { name: "Curry Bowl Co.",          src: "/logos/curry-bowl-sq.webp" },
  { name: "The Lamb on the Strand",  src: "/logos/lamb.webp" },
  { name: "The Ship Inn",            src: "/logos/ship-inn.webp" },
]

// Real customer quotes only. The section stays hidden while this is empty.
const reviews: { quote: string; name: string; business: string }[] = []

export default function Home() {
  return (
    <>
      <section className="bg-brand text-white px-5 pt-14 sm:pt-20">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[clamp(3rem,8.5vw,7rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-balance">
            Food safety software for UK restaurant groups.
          </h1>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="text-xl sm:text-2xl leading-snug max-w-xl">
              Temperatures, HACCP checks and allergen labels for every kitchen, on one screen.
            </p>
            <Link
              href="https://calendly.com/ashwinrajpro/30min" target="_blank" rel="noopener noreferrer"
              className="self-start shrink-0 bg-white text-brand-dark text-lg font-bold px-8 py-4 rounded-full hover:bg-zinc-900 hover:text-white active:scale-[0.98] transition focus-visible:outline-white"
            >
              Book a 30-minute demo
            </Link>
          </div>
        </div>
      </section>

      {/* red band ends halfway down the photo */}
      <div className="bg-gradient-to-b from-brand from-50% to-white to-50% px-5 pt-12">
        <Image
          src="/hero-kitchen.webp"
          alt="A chef checking a tablet in a busy restaurant kitchen"
          width={1280}
          height={720}
          sizes="(min-width: 1192px) 1152px, 100vw"
          preload
          className="w-full max-w-6xl mx-auto aspect-[4/3] sm:aspect-video object-cover object-[35%_center] rounded-2xl"
        />
      </div>

      <section className="bg-white px-5 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-6xl font-extrabold text-zinc-900 tracking-tight">Our prices.</h2>
          <p className="mt-3 text-lg text-zinc-600">Per location, per month, on a 12-month contract. No setup fees.</p>

          <ul className="mt-10 border-t-2 border-zinc-900">
            {prices.map((p) => (
              <li key={p.plan} className="grid grid-cols-[1fr_auto] md:grid-cols-[12rem_1fr_auto] items-baseline gap-x-8 gap-y-1 border-b border-zinc-200 py-6">
                <h3 className="text-2xl font-bold text-zinc-900">{p.plan}</h3>
                <p className="order-last col-span-2 md:order-none md:col-span-1 text-zinc-600">{p.body}</p>
                <p className="text-right">
                  <span className="text-4xl sm:text-5xl font-extrabold text-brand tabular-nums">{p.price}</span>
                  {p.rolling && <span className="block text-sm text-zinc-500">or {p.rolling}</span>}
                </p>
              </li>
            ))}
          </ul>
          <Link href="/pricing" className="inline-block mt-6 font-semibold text-zinc-900 underline underline-offset-4 decoration-brand decoration-2 hover:text-brand">
            Compare plans
          </Link>
        </div>
      </section>

      <section className="bg-white px-5 pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto space-y-16 sm:space-y-24">
          {features.map((f, i) => (
            <div key={f.title} className="grid md:grid-cols-12 gap-6 md:gap-12 items-center">
              <ViewportVideo
                src={f.video}
                label={f.label}
                className={`w-full aspect-video object-cover rounded-2xl md:col-span-8 ${i % 2 === 1 ? "md:order-2" : ""}`}
              />
              <div className="md:col-span-4">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight text-balance">{f.title}</h2>
                <p className="mt-3 text-lg text-zinc-600 leading-relaxed">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AppShowcase />

      <section className="bg-white py-16 border-t border-zinc-200">
        <h2 className="px-5 mb-10 text-center text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight">
          Kitchens we keep safe.
        </h2>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex items-center gap-24 pr-24 animate-marquee w-max">
            {[...clients, ...clients].map((c, i) => (
              <Image
                key={i}
                src={c.src}
                alt={i < clients.length ? c.name : ""}
                width={130}
                height={130}
                className="h-[110px] w-auto shrink-0 object-contain brightness-0 opacity-40 hover:opacity-100 hover:[filter:none] transition"
              />
            ))}
          </div>
        </div>

        {reviews.length > 0 && (
          <ul className="max-w-6xl mx-auto mt-16 px-5 grid md:grid-cols-2 gap-12">
            {reviews.map((r) => (
              <li key={r.name}>
                <blockquote className="text-2xl text-zinc-900 leading-snug">“{r.quote}”</blockquote>
                <p className="mt-3 text-zinc-600">{r.name}, {r.business}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
