import { PageHero } from "@/components/ui"
import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({
  title: "Book a Demo",
  description: "Pick a time for a 30-minute walk through Potato Master, using your locations and your menu.",
  path: "/book-demo",
})

const expects = [
  ["Your kitchens, not our slides", "We walk through the platform using your locations and the way you work."],
  ["Straight answers on price", "You'll leave with a number for your group."],
  ["No hard sell", "If Potato Master isn't right for you, we'll say so."],
]

export default function BookDemoPage() {
  return (
    <>
      <PageHero title="See it working in your kitchens." intro="Thirty minutes on a video call. Pick a time that suits you." />
      <section className="px-5 py-20 sm:py-28">
        <dl className="mx-auto max-w-6xl border-t-2 border-zinc-900">
          {expects.map(([t, b]) => (
            <div key={t} className="grid gap-x-12 gap-y-1 border-b border-zinc-200 py-7 md:grid-cols-2">
              <dt className="text-2xl font-bold sm:text-3xl">{t}</dt>
              <dd className="text-lg leading-relaxed text-zinc-600">{b}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}
