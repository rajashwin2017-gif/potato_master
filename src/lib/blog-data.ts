export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: "Compliance" | "UK Law" | "Technology" | "Operations"
  readTime: string
  date: string
  featured?: boolean
}

export const blogPosts: BlogPost[] = [
  {
    slug: "haccp-digital-transformation",
    title: "HACCP in the Digital Age: Why Paper Logs Are Putting Your Business at Risk",
    excerpt: "Manual temperature checks and paper-based HACCP records leave too much room for human error. Here's what a food safety audit really looks like - and why going digital changes everything for multi-site groups.",
    category: "Compliance",
    readTime: "6 min read",
    date: "2 Aug 2026",
    featured: true,
  },
  {
    slug: "natashas-law-two-years-on",
    title: "Natasha's Law Two Years On: Are UK Restaurants Really Compliant?",
    excerpt: "Since the Food Information (Amendment) Regulations 2021 came into force, allergen labelling for PPDS foods has been mandatory. We look at the common gaps still found in multi-site operations.",
    category: "UK Law",
    readTime: "5 min read",
    date: "28 Jul 2026",
  },
  {
    slug: "what-eho-inspectors-look-for",
    title: "What EHO Inspectors Actually Look For (And How to Be Ready Every Time)",
    excerpt: "EHO inspections are unannounced, and the consequences of a poor result last years. Here's exactly what triggers a closer look - and what keeps inspectors satisfied.",
    category: "Compliance",
    readTime: "8 min read",
    date: "21 Jul 2026",
  },
  {
    slug: "ble-vs-manual-temperature",
    title: "BLE Temperature Sensors vs. Manual Checks: A Side-By-Side Comparison",
    excerpt: "Twice-daily manual temperature logs feel like due diligence. But they leave an 11-hour window where a refrigeration failure goes undetected. Here's what continuous BLE monitoring looks like in practice.",
    category: "Technology",
    readTime: "4 min read",
    date: "14 Jul 2026",
  },
  {
    slug: "multi-site-compliance-challenges",
    title: "The 5 Compliance Challenges Every Multi-Site Group Faces (And One Root Cause)",
    excerpt: "Different standards at different sites. Missing records. High staff turnover. Poor visibility. EHO anxiety. Multi-site restaurant groups share the same problems - and they almost always trace back to one cause.",
    category: "Operations",
    readTime: "5 min read",
    date: "7 Jul 2026",
  },
  {
    slug: "paper-to-digital-transition",
    title: "Moving From Paper to Digital Food Safety: A Step-By-Step Transition Guide",
    excerpt: "Going paperless sounds simple. In practice, it requires buy-in from site managers, retraining kitchen staff, and a system that doesn't create more work than it saves.",
    category: "Operations",
    readTime: "7 min read",
    date: "30 Jun 2026",
  },
]

export const categories = ["All", "Compliance", "UK Law", "Technology", "Operations"] as const
export type Category = typeof categories[number]
