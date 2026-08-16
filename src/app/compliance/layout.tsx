import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "UK Food Safety & HACCP Compliance Software",
  description:
    "Keep UK restaurant sites inspection-ready with named audit trails, temperature alerts, HACCP routines, allergen controls, and exportable compliance records.",
  alternates: { canonical: "https://potatopos.com/compliance" },
  openGraph: {
    title: "UK Food Safety & HACCP Compliance Software | Potato Master",
    description:
      "Keep UK restaurant sites inspection-ready with named audit trails, temperature alerts, HACCP routines, allergen controls, and exportable compliance records.",
    url: "https://potatopos.com/compliance",
  },
  twitter: {
    title: "UK Food Safety & HACCP Compliance Software | Potato Master",
    description:
      "Keep UK restaurant sites inspection-ready with named audit trails, temperature alerts, HACCP routines, allergen controls, and exportable compliance records.",
  },
}

export default function ComplianceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
