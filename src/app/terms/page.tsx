"use client"

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="font-display text-5xl uppercase text-zinc-900 mb-6">Terms of Service</h1>
      <p className="text-zinc-500 text-sm mb-10">Last updated: August 2025</p>
      <div className="prose prose-zinc max-w-none text-zinc-700 space-y-6">
        <p>
          These Terms of Service govern your use of the Potato Master website and compliance
          platform operated by Potato Master Ltd (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), a company registered in
          England and Wales.
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">Use of the platform</h2>
        <p>
          By accessing or using Potato Master, you agree to use it only for lawful purposes and in
          accordance with these Terms. You are responsible for maintaining the confidentiality of
          your account credentials.
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">Subscriptions</h2>
        <p>
          Access to the Potato Master platform is provided on a per-location subscription basis.
          Pricing, billing cycles, and cancellation terms are set out in your subscription
          agreement.
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">Limitation of liability</h2>
        <p>
          Potato Master Ltd shall not be liable for any indirect, incidental, or consequential
          damages arising from your use of the platform. Our total liability shall not exceed the
          fees paid in the preceding three months.
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">Governing law</h2>
        <p>
          These Terms are governed by the laws of England and Wales. Any disputes shall be subject
          to the exclusive jurisdiction of the courts of England and Wales.
        </p>
        <h2 className="text-xl font-semibold text-zinc-900 mt-8">Contact</h2>
        <p>
          For questions about these Terms, contact us at{" "}
          <a href="mailto:hello@potatomaster.co.uk" className="text-[#E02020] hover:underline">
            hello@potatomaster.co.uk
          </a>
          .
        </p>
      </div>
    </div>
  )
}
