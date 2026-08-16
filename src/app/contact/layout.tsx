import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Book a Demo: Restaurant Compliance Software",
  description:
    "Talk to the Potato Master team about food-safety compliance, multi-site operations, temperature monitoring, and pricing for your restaurant group.",
  alternates: { canonical: "https://potatopos.com/contact" },
  openGraph: {
    title: "Book a Demo: Restaurant Compliance Software | Potato Master",
    description:
      "Talk to the Potato Master team about food-safety compliance, multi-site operations, temperature monitoring, and pricing for your restaurant group.",
    url: "https://potatopos.com/contact",
  },
  twitter: {
    title: "Book a Demo: Restaurant Compliance Software | Potato Master",
    description:
      "Talk to the Potato Master team about food-safety compliance, multi-site operations, temperature monitoring, and pricing for your restaurant group.",
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
