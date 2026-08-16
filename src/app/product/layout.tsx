import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Restaurant Compliance & Operations Platform",
  description:
    "Give owners, operations managers, and kitchen teams one live platform for compliance checks, temperature alerts, audit trails, and multi-site visibility.",
  alternates: { canonical: "https://potatopos.com/product" },
  openGraph: {
    title: "Restaurant Compliance & Operations Platform | Potato Master",
    description:
      "Give owners, operations managers, and kitchen teams one live platform for compliance checks, temperature alerts, audit trails, and multi-site visibility.",
    url: "https://potatopos.com/product",
  },
  twitter: {
    title: "Restaurant Compliance & Operations Platform | Potato Master",
    description:
      "Give owners, operations managers, and kitchen teams one live platform for compliance checks, temperature alerts, audit trails, and multi-site visibility.",
  },
}

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
