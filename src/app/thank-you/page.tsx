import { Notice } from "@/components/Notice"
import { TextLink } from "@/components/ui"
import { pageMeta } from "@/lib/site"

export const metadata = pageMeta({ title: "Demo Request Received", description: "We'll be in touch within one business day to arrange a time.", path: "/thank-you", index: false })

export default function Page() {
  return (
    <Notice title="Demo request received.">
      <p>We&apos;ll be in touch within one business day to arrange a time.</p>
      <p><TextLink href="/product">See a day with Potato Master</TextLink></p>
    </Notice>
  )
}
