"use client"

import { useEffect } from "react"
import { Notice } from "@/components/Notice"
import { site } from "@/lib/site"

export default function ErrorPage({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <Notice title="This page didn't load.">
      <p>Something went wrong on our side. Reloading usually fixes it. If it doesn&apos;t, email {site.email}.</p>
      <button type="button" onClick={() => window.location.reload()} className="rounded-full bg-brand px-8 py-4 text-lg font-bold text-white transition hover:bg-brand-dark active:scale-[0.98]">
        Reload the page
      </button>
    </Notice>
  )
}
