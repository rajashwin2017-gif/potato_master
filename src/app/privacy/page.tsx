"use client"

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="font-display text-5xl uppercase text-zinc-900 mb-6">Privacy Policy</h1>
      <p className="text-zinc-500 text-sm mb-10">Last updated: August 2025</p>
      <div className="prose prose-zinc max-w-none text-zinc-700 space-y-6">
        <p>
          Potato Master Ltd (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting your personal data. This
          Privacy Policy explains how we collect, use, and safeguard information when you use our
          website at <strong>potatopos.com</strong> and our food safety compliance software.
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">Data we collect</h2>
        <p>
          We may collect your name, email address, company name, and usage data when you book a
          demo, contact us, or use our platform. We do not sell your data to third parties.
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">How we use your data</h2>
        <p>
          Your data is used to provide and improve our services, respond to enquiries, and send
          relevant product updates where you have consented. We process data in accordance with UK
          GDPR and the Data Protection Act 2018.
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">Your rights</h2>
        <p>
          You have the right to access, correct, or delete your personal data at any time. To
          exercise your rights, contact us at{" "}
          <a href="mailto:hello@potatomaster.co.uk" className="text-[#E02020] hover:underline">
            hello@potatomaster.co.uk
          </a>
          .
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">Contact</h2>
        <p>
          Potato Master Ltd, United Kingdom.{" "}
          <a href="mailto:hello@potatomaster.co.uk" className="text-[#E02020] hover:underline">
            hello@potatomaster.co.uk
          </a>
        </p>
      </div>
    </div>
  )
}
