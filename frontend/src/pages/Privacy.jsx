import LegalDocument from "../components/LegalDocument"

const sections = [
  [
    "Data stored in this build",
    "Without a connected backend, Quorvix stores profiles, publication records, plan choices, contact messages, preferences, settings, and activity in your browser local storage.\n\nQuorvix does not store a password for the email access flow.",
  ],
  [
    "How stored data is used",
    "The app uses profile data to display your account, publication data to build the catalog and reader, plan data to show pricing, and activity data to populate dashboard history.",
  ],
  [
    "Email access",
    "The access form checks that an email contains @ and a dot. Orbit Check confirms a continuous press. This browser-only flow is not server authentication and should not be treated as an identity check.",
  ],
  [
    "Data sharing",
    "This build does not send stored profile or publication data to a Quorvix server. The Google Fonts stylesheet may request font files from Google when the page loads.",
  ],
  [
    "Exporting and removing data",
    "The Account page can export stored profile, preference, plan, and activity data as JSON. You can clear reading activity there.\n\nClearing this site's local storage in browser settings removes all profiles, content, plans, settings, activity, and messages stored by this build.",
  ],
  [
    "Security limits",
    "Browser storage is not a replacement for server access control. Do not enter confidential information. A production launch requires a connected backend, reviewed access controls, data retention rules, and a reviewed privacy policy.",
  ],
]

export default function Privacy() {
  return (
    <LegalDocument
      title="Privacy notice"
      summary="What the current Quorvix browser build stores, how the interface uses it, and how you can export or remove it."
      updated="Applies to the current browser-only build"
      sections={sections}
      contactLabel="Privacy questions"
    />
  )
}
