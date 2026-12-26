import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { JsonLd, TextLink } from "@/components/ui"
import { articles, formatDate } from "@/lib/articles"
import { pageMeta, site } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) return {}
  return pageMeta({ title: article.title, description: article.excerpt, path: `/blog/${slug}`, type: "article" })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const index = articles.findIndex((a) => a.slug === slug)
  const article = articles[index]
  if (!article) notFound()
  const next = [1, 2].map((n) => articles[(index + n) % articles.length])
  const url = `${site.url}/blog/${slug}`

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: article.title,
              description: article.excerpt,
              datePublished: article.reviewed,
              dateModified: article.reviewed,
              mainEntityOfPage: url,
              image: `${site.url}/og.png`,
              author: { "@id": `${site.url}/#organization` },
              publisher: { "@id": `${site.url}/#organization` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Guides", item: `${site.url}/blog` },
                { "@type": "ListItem", position: 2, name: article.title, item: url },
              ],
            },
          ],
        }}
      />
      <article className="px-5 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-3xl">
          <TextLink href="/blog">All guides</TextLink>
          <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.025em]">{article.title}</h1>
          <p className="mt-6 border-b-2 border-zinc-900 pb-6 text-zinc-600">
            {article.minutes} min read. Reviewed {formatDate(article.reviewed)}.
          </p>
          <div className="prose-pm mt-10"><article.Body /></div>
          <p className="mt-14 max-w-[68ch] border-t border-zinc-200 pt-6 text-zinc-600">
            This is general guidance, not legal advice. Your local authority&apos;s food safety team can answer questions about your business.
          </p>
        </div>
      </article>

      <aside aria-labelledby="next" className="bg-zinc-100 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 id="next" className="text-3xl font-extrabold tracking-[-0.02em]">Read next</h2>
          <ul className="mt-6 border-t-2 border-zinc-900">
            {next.map((a) => (
              <li key={a.slug} className="border-b border-zinc-300">
                <Link href={`/blog/${a.slug}`} className="block py-5 text-xl leading-snug font-bold transition-colors hover:text-brand">{a.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  )
}
