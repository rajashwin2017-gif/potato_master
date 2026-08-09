import type { Metadata } from "next"
export const metadata: Metadata = { title: "You're on the list" }
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
