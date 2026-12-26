"use server"

import { redirect } from "next/navigation"

export type Enquiry = { name: string; email: string; business: string; subject: string; message: string }
export type ContactState = {
  values: Enquiry
  errors: Partial<Record<keyof Enquiry, string>>
  /** The message was fine but could not be delivered. */
  undelivered?: boolean
}

const MAX = { name: 120, email: 200, business: 160, subject: 80, message: 5000 } as const

/** Checks an enquiry and posts it as JSON to ENQUIRY_WEBHOOK_URL (Formspree, Zapier, Make and similar all accept this). */
export async function sendEnquiry(_prev: ContactState, form: FormData): Promise<ContactState> {
  const read = (key: keyof Enquiry) => String(form.get(key) ?? "").trim().slice(0, MAX[key])
  const values: Enquiry = { name: read("name"), email: read("email"), business: read("business"), subject: read("subject"), message: read("message") }

  const errors: ContactState["errors"] = {}
  if (!values.name) errors.name = "Tell us your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter an email address we can reply to, like you@yourgroup.co.uk."
  if (!values.message) errors.message = "Write a short message so we know how to help."
  if (Object.keys(errors).length > 0) return { values, errors }

  // Hidden field that only bots fill in. Let them think it worked.
  const isBot = Boolean(form.get("website"))
  if (!isBot && !(await deliver(values))) return { values, errors: {}, undelivered: true }

  redirect("/thank-you-contact")
}

async function deliver(enquiry: Enquiry) {
  const url = process.env.ENQUIRY_WEBHOOK_URL
  if (!url) {
    console.error("Contact form: ENQUIRY_WEBHOOK_URL is not set, so an enquiry could not be delivered.")
    return false
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) console.error(`Contact form: the webhook answered ${res.status}.`)
    return res.ok
  } catch (error) {
    console.error("Contact form: the webhook could not be reached.", error)
    return false
  }
}
