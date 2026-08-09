import Link from "next/link"

const columns = [
  {
    heading: "Platform",
    links: [
      { href: "/product", label: "Product overview" },
      { href: "/features", label: "Features" },
      { href: "/compliance", label: "UK compliance" },
      { href: "/pricing", label: "Pricing" },
      { href: "/product-roadmap", label: "Roadmap" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Blog" },
      { href: "/contact", label: "Contact" },
      { href: "/book-demo", label: "Book a demo" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-white">
      <div className="max-w-6xl mx-auto px-5 pt-14 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <span className="w-8 h-8 rounded-lg bg-[#E02020] flex items-center justify-center group-hover:bg-[#B51515] transition-colors">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C9.5 2 4.5 4.5 4 9.5C3.5 14.5 6 21.5 10.5 22.5C15 23.5 21 20.5 21.5 15.5C22 10 19.5 3.5 15 2.5C14 2.2 13 2 12 2Z" fill="white"/>
                  <ellipse cx="7.5" cy="9" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7.5 9)"/>
                  <ellipse cx="7" cy="12" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7 12)"/>
                  <ellipse cx="7.5" cy="15" rx="0.9" ry="0.6" fill="#E02020" transform="rotate(-20 7.5 15)"/>
                  <rect x="10" y="10" width="10" height="11" rx="1.5" fill="#E02020"/>
                  <rect x="13" y="8" width="4.5" height="3.5" rx="1" fill="#E02020"/>
                  <circle cx="15.25" cy="9.2" r="0.85" fill="white"/>
                  <circle cx="12.2" cy="13.2" r="0.5" fill="white"/>
                  <rect x="13.5" y="12.75" width="5.2" height="0.85" rx="0.4" fill="white"/>
                  <circle cx="12.2" cy="15.7" r="0.5" fill="white"/>
                  <rect x="13.5" y="15.25" width="5.2" height="0.85" rx="0.4" fill="white"/>
                  <circle cx="12.2" cy="18.2" r="0.5" fill="white"/>
                  <rect x="13.5" y="17.75" width="5.2" height="0.85" rx="0.4" fill="white"/>
                  <path d="M11 17.5L13.5 21L21 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="font-semibold text-zinc-900 text-[15px] tracking-tight">
                Potato Master
              </span>
            </Link>
            <p className="text-sm text-zinc-500 max-w-xs leading-relaxed mb-6">
              Food safety intelligence for UK multi-site restaurant groups. Real-time compliance from one platform.
            </p>
            <div className="inline-flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-full px-3.5 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-zinc-600 font-medium">Early access · UK only</span>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading}>
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} Potato Master Ltd. All rights reserved.
          </p>
          <p className="text-xs text-zinc-400">Built for UK food businesses</p>
        </div>
      </div>
    </footer>
  )
}
