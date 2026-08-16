import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Restaurant Compliance Software Pricing",
  description:
    "See what is included in Potato Master's per-location subscription for restaurant groups, including monitoring, HACCP logs, allergen labels, reporting, and support.",
  alternates: { canonical: "https://potatopos.com/pricing" },
  openGraph: {
    title: "Restaurant Compliance Software Pricing | Potato Master",
    description:
      "See what is included in Potato Master's per-location subscription for restaurant groups, including monitoring, HACCP logs, allergen labels, reporting, and support.",
    url: "https://potatopos.com/pricing",
  },
  twitter: {
    title: "Restaurant Compliance Software Pricing | Potato Master",
    description:
      "See what is included in Potato Master's per-location subscription for restaurant groups, including monitoring, HACCP logs, allergen labels, reporting, and support.",
  },
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
