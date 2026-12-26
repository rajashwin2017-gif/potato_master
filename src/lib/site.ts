import type { Metadata } from "next"

export const site = {
  name: "Potato Master",
  url: "https://potatopos.com",
  email: "support@potatopos.com",
  demoUrl: "https://calendly.com/ashwinrajpro/30min",
  // Where customers sign in. Until this is set, /sign-in tells people how to get their link.
  appUrl: process.env.NEXT_PUBLIC_APP_URL,
}

type PageMeta = {
  title: string
  description: string
  path: string
  index?: boolean
  type?: "website" | "article"
}

// Next merges metadata shallowly, so every page has to restate its share image.
export function pageMeta({ title, description, path, index = true, type = "website" }: PageMeta): Metadata {
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: "Potato Master, food safety software for UK restaurant groups" }]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: site.name, locale: "en_GB", title, description, url: path, images },
    twitter: { card: "summary_large_image", title, description, images },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  }
}
