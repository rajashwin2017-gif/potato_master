import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "Learn how Potato Master collects, uses, and protects your personal data in accordance with UK GDPR and the Data Protection Act 2018.",
  path: "/privacy",
})

export default function PrivacyPage() {
  return (
    <div className="px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
      <h1 className="text-[clamp(2.75rem,7vw,5rem)] leading-none font-extrabold tracking-[-0.025em]">Privacy Policy</h1>
      <p className="mt-6 border-b-2 border-zinc-900 pb-6 text-zinc-600">Last updated: August 2025</p>
      <div className="prose-pm mt-10">
        <p>
          Potato Master Ltd (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting your personal data. This
          Privacy Policy explains how we collect, use, and safeguard information when you use our
          website at <strong>potatopos.com</strong> and our food safety compliance software.
        </p>
        <h2>Data we collect</h2>
        <p>
          We may collect your name, email address, company name, and usage data when you book a
          demo, contact us, or use our platform. We do not sell your data to third parties.
        </p>
        <h2>How we use your data</h2>
        <p>
          Your data is used to provide and improve our services, respond to enquiries, and send
          relevant product updates where you have consented. We process data in accordance with UK
          GDPR and the Data Protection Act 2018.
        </p>
        <h2>Your rights</h2>
        <p>
          You have the right to access, correct, or delete your personal data at any time. To
          exercise your rights, contact us at{" "}
          <a href="mailto:support@potatopos.com">
            support@potatopos.com
          </a>
          .
        </p>
        <h2>Contact</h2>
        <p>
          Potato Master Ltd, United Kingdom.{" "}
          <a href="mailto:support@potatopos.com">
            support@potatopos.com
          </a>
        </p>
      </div>
      </div>
    </div>
  )
}
