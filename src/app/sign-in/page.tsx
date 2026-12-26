import { Notice } from "@/components/Notice"
import { pageMeta, site } from "@/lib/site"

export const metadata = pageMeta({
  title: "Sign In",
  description: "Sign in to Potato Master, or get help finding your sign-in link.",
  path: "/sign-in",
  index: false,
})

export default function SignInPage() {
  return (
    <Notice title="Sign in.">
      {site.appUrl ? (
        <>
          <p>Owners and managers sign in with an email address. Kitchen staff use their PIN.</p>
          <a href={site.appUrl} className="inline-block rounded-full bg-brand px-8 py-4 text-lg font-bold text-white transition hover:bg-brand-dark active:scale-[0.98]">Go to the app</a>
        </>
      ) : (
        <>
          <p>Use the sign-in link you were sent when your sites were set up. Kitchen staff can ask their manager for it.</p>
          <p>
            Can&apos;t find it? Email{" "}
            <a href={`mailto:${site.email}?subject=Sign-in%20link`} className="font-semibold text-zinc-900 underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">{site.email}</a>
            {" "}and we&apos;ll send it again.
          </p>
        </>
      )}
    </Notice>
  )
}
