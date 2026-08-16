import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "HACCP, Temperature & Allergen Labelling Software",
  description:
    "Explore HACCP routines, BLE temperature monitoring, EHO readiness scores, allergen labels, PDF exports, staff PIN access, and multi-site reporting.",
  alternates: { canonical: "https://potatopos.com/features" },
  openGraph: {
    title: "HACCP, Temperature & Allergen Labelling Software | Potato Master",
    description:
      "Explore HACCP routines, BLE temperature monitoring, EHO readiness scores, allergen labels, PDF exports, staff PIN access, and multi-site reporting.",
    url: "https://potatopos.com/features",
  },
  twitter: {
    title: "HACCP, Temperature & Allergen Labelling Software | Potato Master",
    description:
      "Explore HACCP routines, BLE temperature monitoring, EHO readiness scores, allergen labels, PDF exports, staff PIN access, and multi-site reporting.",
  },
}

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
