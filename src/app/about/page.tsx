import { PageHero, SectionTitle } from "@/components/ui"
import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({
  title: "About",
  description: "Why we built Potato Master: food safety software made for UK restaurant groups, by people who were tired of clipboards.",
  path: "/about",
})

// Real people only. The section stays hidden while this is empty.
const team: { name: string; role: string; bio: string }[] = []

const principles = [
  { title: "Always inspection-ready", body: "Compliance is how the kitchen runs every day, not a scramble before a visit." },
  { title: "Visibility without presence", body: "You should know the state of every kitchen without being in any of them." },
  { title: "No friction for staff", body: "PIN in, task done, PIN out. Kitchens are busy enough." },
  { title: "Hardware first", body: "Sensors and label printers are part of the product, not something bolted on later." },
  { title: "UK depth over breadth", body: "HACCP, EHO visits and Natasha's Law, done properly, before anything else." },
]

export default function AboutPage() {
  return (
    <>
      <PageHero title="Built because the problem was too obvious to ignore." intro="UK restaurants ran food safety on clipboards. So we built the fix." />

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionTitle>We ran restaurants. We hated the paperwork.</SectionTitle>
          <div className="space-y-5 text-xl leading-relaxed text-zinc-700">
            <p>Running a UK restaurant group meant spending far too much time on compliance, and still not being sure we were compliant.</p>
            <p>Temperature logs were filled in from memory. Allergen matrices lived in spreadsheets nobody maintained. Getting ready for an EHO was a frantic week of digging out records.</p>
            <p>The software we found was either a generic task list with a compliance label on it, or an enterprise system built for factories. Nothing fitted a restaurant group.</p>
            <p>So we built Potato Master from scratch, around UK food law and the way kitchens really work.</p>
          </div>
        </div>
      </section>

      <section className="bg-zinc-100 px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle>What we hold ourselves to.</SectionTitle>
          <dl className="mt-12 border-t-2 border-zinc-900">
            {principles.map((p) => (
              <div key={p.title} className="grid gap-x-12 gap-y-1 border-b border-zinc-300 py-7 md:grid-cols-2">
                <dt className="text-2xl font-bold sm:text-3xl">{p.title}</dt>
                <dd className="text-lg leading-relaxed text-zinc-600">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {team.length > 0 && (
        <section className="px-5 pt-20 sm:pt-28">
          <div className="mx-auto max-w-6xl">
            <SectionTitle>The team.</SectionTitle>
            <ul className="mt-12 grid gap-10 md:grid-cols-3">
              {team.map((m) => (
                <li key={m.name}>
                  <h3 className="text-2xl font-bold">{m.name}</h3>
                  <p className="font-semibold text-brand">{m.role}</p>
                  <p className="mt-2 text-lg leading-relaxed text-zinc-600">{m.bio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionTitle>Why &ldquo;Potato Master&rdquo;?</SectionTitle>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-zinc-700">
            Because the potato is in every kitchen, and it still needs storing, prepping, labelling and cooking properly. And because food safety is serious enough already.
          </p>
        </div>
      </section>
    </>
  )
}
