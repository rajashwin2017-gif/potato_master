import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque } from "next/font/google"
import "./globals.css"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import { JsonLd } from "@/components/ui"
import { pageMeta, site } from "@/lib/site"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-brand",
  display: "swap",
})

const title = "Food Safety Compliance Software UK | Potato Master"

export const metadata: Metadata = {
  ...pageMeta({
    title,
    description:
      "Food safety software for UK restaurant groups. Fridge temperatures, HACCP checks and allergen labels for every kitchen, on one screen. From £49 per location.",
    path: "/",
  }),
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Potato Master" },
}

export const viewport: Viewport = { themeColor: "#ffffff" }

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.webp`,
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email, areaServed: "GB", availableLanguage: "English" },
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, inLanguage: "en-GB", publisher: { "@id": `${site.url}/#organization` } },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={bricolage.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col bg-white font-sans text-zinc-900">
        <JsonLd data={jsonLd} />
        <a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-zinc-900 px-5 py-3 font-bold text-white focus:translate-y-0">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="flex-1 pt-20 outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
