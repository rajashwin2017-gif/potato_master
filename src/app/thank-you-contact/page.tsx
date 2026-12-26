import { Notice } from "@/components/Notice"
import { TextLink } from "@/components/ui"
import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({ title: "Message Received", description: "A real person will reply within one business day.", path: "/thank-you-contact", index: false })

export default function Page() {
  return (
    <Notice title="Message received.">
      <p>A real person will reply within one business day.</p>
      <p><TextLink href="/blog">Read our food safety guides</TextLink></p>
    </Notice>
  )
}
