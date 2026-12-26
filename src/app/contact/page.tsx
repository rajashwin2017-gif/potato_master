import { DemoButton, PageHero } from "@/components/ui"
import { pageMeta, site } from "@/lib/site"
import { ContactForm } from "./ContactForm"

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Talk to the Potato Master team about food safety, temperature monitoring and pricing for your restaurant group. A real person replies within one business day.",
  path: "/contact",
})

export default function ContactPage() {
  return (
    <>
      <PageHero title="You'll hear from a real person." intro="We're a small team. We reply within one business day." action={null} />
      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <ContactForm />
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-bold">Prefer email?</h2>
              <a href={`mailto:${site.email}`} className="mt-1 inline-block py-1 text-lg font-semibold break-all underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">{site.email}</a>
            </div>
            <div data-demo-cta>
              <h2 className="text-2xl font-bold">Want to see it?</h2>
              <p className="mt-1 mb-5 text-lg text-zinc-600">Skip the form and pick a time.</p>
              <DemoButton tone="red" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
