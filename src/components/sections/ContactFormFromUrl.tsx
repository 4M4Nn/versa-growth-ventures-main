"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { ContactForm } from "@/components/sections/ContactForm"

function ContactFormWithEnquiry() {
  const enquiry = useSearchParams().get("enquiry") ?? undefined
  return <ContactForm defaultEnquiry={enquiry} />
}

// The page is statically exported, so ?enquiry= is read in the browser.
// The fallback keeps a working form in the pre-rendered HTML.
export function ContactFormFromUrl() {
  return (
    <Suspense fallback={<ContactForm />}>
      <ContactFormWithEnquiry />
    </Suspense>
  )
}
