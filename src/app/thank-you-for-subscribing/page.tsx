import { Notice } from "@/components/Notice"
import { TextLink } from "@/components/ui"
import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({ title: "Subscribed", description: "We'll email you when there's a new guide or a change to UK food law.", path: "/thank-you-for-subscribing", index: false })

export default function Page() {
  return (
    <Notice title="You're on the list.">
      <p>We&apos;ll email you when there&apos;s a new guide or a change to UK food law.</p>
      <p><TextLink href="/blog">Read our food safety guides</TextLink></p>
    </Notice>
  )
}
