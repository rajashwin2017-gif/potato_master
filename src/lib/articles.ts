import type { ComponentType } from "react"
import * as Body from "@/content/articles"

export type Article = {
  slug: string
  title: string
  excerpt: string
  topic: string
  minutes: number
  /** ISO date of the last factual review */
  reviewed: string
  Body: ComponentType
}

export const articles: Article[] = [
  {
    slug: "what-eho-inspectors-look-for",
    title: "What EHO inspectors look for, and how to be ready any day",
    excerpt: "The three areas behind your food hygiene rating, what to have to hand, and what you can do if you disagree with the result.",
    topic: "Inspections",
    minutes: 4,
    reviewed: "2026-12-26",
    Body: Body.EhoInspections,
  },
  {
    slug: "natashas-law-common-gaps",
    title: "Natasha's Law: what needs a label, and where kitchens slip up",
    excerpt: "Which food counts as prepacked for direct sale, what has to be on the label, and four common mistakes to check for.",
    topic: "Allergens",
    minutes: 3,
    reviewed: "2026-12-26",
    Body: Body.NatashasLaw,
  },
  {
    slug: "haccp-digital-transformation",
    title: "HACCP in plain English: seven principles and the trouble with paper",
    excerpt: "What the law asks for, what each principle looks like in a restaurant kitchen, and why the records are the part that goes wrong.",
    topic: "HACCP",
    minutes: 4,
    reviewed: "2026-12-26",
    Body: Body.Haccp,
  },
  {
    slug: "ble-vs-manual-temperature",
    title: "Fridge sensors or manual checks? You need both",
    excerpt: "A side-by-side look at what each one catches, what it misses, and which checks still need a person with a probe.",
    topic: "Temperatures",
    minutes: 3,
    reviewed: "2026-12-26",
    Body: Body.SensorsVsManual,
  },
  {
    slug: "multi-site-compliance-challenges",
    title: "Five food safety problems every restaurant group runs into",
    excerpt: "Different habits at each site, missing records, new starters, and finding out too late. They usually share one cause.",
    topic: "Running a group",
    minutes: 3,
    reviewed: "2026-12-26",
    Body: Body.MultiSite,
  },
  {
    slug: "paper-to-digital-transition",
    title: "How to move a kitchen from paper to digital checks",
    excerpt: "A step-by-step plan that starts with one site and keeps your old records where an inspector can find them.",
    topic: "Running a group",
    minutes: 3,
    reviewed: "2026-12-26",
    Body: Body.PaperToDigital,
  },
]

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso))
