import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Read the Potato Master Terms of Service governing your use of our food safety compliance platform and website.",
  alternates: { canonical: "https://potatopos.com/terms" },
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
