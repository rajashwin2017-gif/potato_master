import type { Metadata } from "next"
import { Bebas_Neue, Inter } from "next/font/google"
import "./globals.css"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://potatopos.com"),
  title: {
    default: "Food Safety Compliance Software UK | Potato Master",
    template: "%s | Potato Master",
  },
  description:
    "Real-time food safety compliance software for UK multi-site restaurant groups. Manage HACCP checks, temperatures, allergens, and EHO readiness in one platform.",
  alternates: { canonical: "https://potatopos.com/" },
  openGraph: {
    type: "website",
    siteName: "Potato Master",
    title: "Food Safety Compliance Software UK | Potato Master",
    description:
      "Real-time food safety compliance software for UK multi-site restaurant groups. Manage HACCP checks, temperatures, allergens, and EHO readiness in one platform.",
    url: "https://potatopos.com",
    images: [{ url: "/logo.webp", width: 512, height: 512, alt: "Potato Master logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Food Safety Compliance Software UK | Potato Master",
    description:
      "Real-time food safety compliance for UK multi-site restaurant groups. HACCP, temperature monitoring, allergen labels, and EHO readiness in one platform.",
    images: ["/logo.webp"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://potatopos.com/#organization",
      name: "Potato Master",
      url: "https://potatopos.com",
      logo: "https://potatopos.com/logo.webp",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "hello@potatomaster.co.uk",
        areaServed: "GB",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://potatopos.com/#website",
      url: "https://potatopos.com",
      name: "Potato Master",
      publisher: { "@id": "https://potatopos.com/#organization" },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#0A2540] antialiased">
        <Nav />
        <main className="flex-1 pt-[108px]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
