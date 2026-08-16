import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how Potato Master collects, uses, and protects your personal data in accordance with UK GDPR and the Data Protection Act 2018.",
  alternates: { canonical: "https://potatopos.com/privacy" },
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
