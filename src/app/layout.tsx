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
  title: { default: "Potato Master", template: "%s — Potato Master" },
  description:
    "Food safety intelligence for UK multi-site restaurant groups. Real-time compliance, temperature monitoring, and EHO readiness from one platform.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[#0A2540] antialiased">
        <Nav />
        <main className="flex-1 pt-[108px]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
