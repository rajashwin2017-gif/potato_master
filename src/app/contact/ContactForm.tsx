"use client"

import { useActionState, type ReactNode } from "react"
import { site } from "@/lib/site"
import { sendEnquiry, type ContactState, type Enquiry } from "./actions"

const subjects = ["A question", "Pricing", "Help with my account", "Feature request", "Partnership or press"]
const initial: ContactState = { values: { name: "", email: "", business: "", subject: subjects[0], message: "" }, errors: {} }

const field = "mt-2 block w-full rounded-xl border-2 border-zinc-300 bg-white px-4 py-3 text-lg text-zinc-900 transition-colors placeholder:text-zinc-500 hover:border-zinc-400 focus:border-zinc-900 focus:outline-none aria-invalid:border-brand"

function mailto(v: Enquiry) {
  const body = `${v.message}\n\n${v.name}${v.business ? `\n${v.business}` : ""}\n${v.email}`
  return `mailto:${site.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial)
  const { values, errors } = state

  const props = (name: keyof Enquiry) => ({
    id: name,
    name,
    defaultValue: values[name],
    className: field,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  })
  const row = (name: keyof Enquiry, label: ReactNode, control: ReactNode) => (
    <div>
      <label htmlFor={name} className="font-bold">{label}</label>
      {control}
      {errors[name] && <p id={`${name}-error`} className="mt-2 font-semibold text-brand-dark">{errors[name]}</p>}
    </div>
  )

  return (
    <form action={action} noValidate className="space-y-6">
      <div role="alert">
        {state.undelivered && (
          <div className="rounded-xl bg-brand p-6 text-white">
            <p className="text-xl font-bold">We couldn&apos;t send your message from here.</p>
            <p className="mt-1">Nothing is lost. Your message is still below, and you can send it from your own email instead.</p>
            <a href={mailto(values)} className="mt-4 inline-block rounded-full bg-white px-6 py-3 font-bold text-brand-dark transition hover:bg-zinc-900 hover:text-white focus-visible:outline-white">
              Send it by email
            </a>
          </div>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {row("name", "Name", <input {...props("name")} type="text" autoComplete="name" required />)}
        {row("email", "Work email", <input {...props("email")} type="email" autoComplete="email" required />)}
      </div>
      {row("business", <>Restaurant or group <span className="font-normal text-zinc-600">(optional)</span></>, <input {...props("business")} type="text" autoComplete="organization" />)}
      {row(
        "subject",
        "What's it about?",
        // React resets forms after an action but leaves selects behind, so remount it with the right value
        <select key={values.subject} {...props("subject")}>{subjects.map((s) => <option key={s}>{s}</option>)}</select>,
      )}
      {row("message", "Message", <textarea {...props("message")} rows={6} required />)}

      <div aria-hidden className="absolute -left-[999rem]">
        <label>Website <input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <button type="submit" disabled={pending} className="w-full rounded-full bg-brand px-8 py-4 text-lg font-bold text-white transition hover:bg-brand-dark active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  )
}
