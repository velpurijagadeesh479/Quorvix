import LegalDocument from "../components/LegalDocument"

const sections = [
  [
    "Email access",
    "Use an email address you control. The email must contain @ and a dot. Orbit Check confirms a person is present, but the browser-only flow does not verify identity.",
  ],
  [
    "Published content",
    "Administrators are responsible for the publication text they add and must have permission to publish it. Readers may not redistribute publication text without permission from its rights holder.",
  ],
  [
    "Acceptable use",
    "Do not use the interface to store confidential information, unlawful material, or text you do not have permission to publish. Do not attempt to interfere with another person's browser data.",
  ],
  [
    "Plans and payment",
    "Prices are plan settings managed inside Quorvix. Choosing a plan records the selection in the browser. It does not charge a payment method, create an invoice, or start a paid subscription.",
  ],
  [
    "Browser storage",
    "Profiles, publications, plans, preferences, messages, and activity may be stored in local storage. Browser data may be removed by the user, browser settings, or a storage reset. The build does not provide cross-device sync.",
  ],
  [
    "Availability",
    "This build is provided for interface evaluation. It does not promise server storage, email delivery, payment processing, account recovery, or uninterrupted availability.",
  ],
  [
    "Production use",
    "A production launch requires reviewed commercial terms, content licences, security controls, payment terms, and a privacy policy. This page describes the current interface and does not replace legal review.",
  ],
]

export default function Terms() {
  return (
    <LegalDocument
      title="Terms of use"
      summary="The conditions that apply when using the current browser-only Quorvix interface."
      updated="Applies to the current browser-only build"
      sections={sections}
      contactLabel="Terms questions"
    />
  )
}
