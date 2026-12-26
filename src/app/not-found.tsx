import { Notice } from "@/components/Notice"
import { TextLink } from "@/components/ui"

export const metadata = { title: "Page Not Found" }

export default function NotFound() {
  return (
    <Notice title="This one's past its use-by date.">
      <p>The page you&apos;re after has moved or never existed.</p>
      <p className="flex flex-wrap gap-x-8 gap-y-2">
        <TextLink href="/">Go to the homepage</TextLink>
        <TextLink href="/pricing">See prices</TextLink>
        <TextLink href="/blog">Read our guides</TextLink>
      </p>
    </Notice>
  )
}
