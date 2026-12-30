import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({
  title: "Terms of Service",
  description: "Read the Potato Master Terms of Service governing your use of our food safety compliance platform and website.",
  path: "/terms",
})

export default function TermsPage() {
  return (
    <div className="px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
      <h1 className="text-[clamp(2.75rem,7vw,5rem)] leading-none font-extrabold tracking-[-0.025em]">Terms of Service</h1>
      <p className="mt-6 border-b-2 border-zinc-900 pb-6 text-zinc-600">Last updated: August 2025</p>
      <div className="prose-pm mt-10">
        <p>
          These Terms of Service govern your use of the Potato Master website and compliance
          platform operated by MASTEROPS TECHNOLOGIES LTD (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), a company registered in
          England and Wales.
        </p>
        <h2>Use of the platform</h2>
        <p>
          By accessing or using Potato Master, you agree to use it only for lawful purposes and in
          accordance with these Terms. You are responsible for maintaining the confidentiality of
          your account credentials.
        </p>
        <h2>Subscriptions</h2>
        <p>
          Access to the Potato Master platform is provided on a per-location subscription basis.
          Pricing, billing cycles, and cancellation terms are set out in your subscription
          agreement.
        </p>
        <h2>Limitation of liability</h2>
        <p>
          MASTEROPS TECHNOLOGIES LTD shall not be liable for any indirect, incidental, or consequential
          damages arising from your use of the platform. Our total liability shall not exceed the
          fees paid in the preceding three months.
        </p>
        <h2>Governing law</h2>
        <p>
          These Terms are governed by the laws of England and Wales. Any disputes shall be subject
          to the exclusive jurisdiction of the courts of England and Wales.
        </p>
        <h2>Contact</h2>
        <p>
          For questions about these Terms, contact us at{" "}
          <a href="mailto:support@potatopos.com">
            support@potatopos.com
          </a>
          .
        </p>
      </div>
      </div>
    </div>
  )
}
