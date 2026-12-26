import type { MetadataRoute } from "next"
import { articles } from "@/lib/articles"
import { site } from "@/lib/site"

const pages = ["", "/product", "/features", "/compliance", "/pricing", "/blog", "/about", "/product-roadmap", "/contact", "/book-demo", "/privacy", "/terms"]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...articles.map((a) => ({ url: `${site.url}/blog/${a.slug}`, lastModified: a.reviewed })),
  ]
}
