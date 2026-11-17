import { ArrowUp, FileText } from "lucide-react"
import Footer from "./Footer"
import PageTransition from "./PageTransition"

function sectionId(index, title) {
  return `section-${index + 1}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
}

export default function LegalDocument({
  title,
  summary,
  updated,
  sections,
  contactLabel,
}) {
  return (
    <PageTransition>
      <main
        id="legal-top"
        className="min-h-screen bg-[#f3efe7] pt-16 text-[#12213a]"
      >
        <header className="border-b border-[#d6cec1] px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-[#e0e9e4] text-[#55776b]">
              <FileText size={19} />
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-[#718d83]">
              Legal information
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#687873] sm:text-base">
              {summary}
            </p>
            <p className="mt-5 text-xs text-[#87938f]">{updated}</p>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-8 lg:hidden">
            <label
              htmlFor="legal-sections"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#71817b]"
            >
              Jump to section
            </label>
            <select
              id="legal-sections"
              defaultValue=""
              onChange={(event) => {
                if (event.target.value)
                  document
                    .getElementById(event.target.value)
                    ?.scrollIntoView({ behavior: "smooth" })
              }}
              className="h-12 w-full rounded-xl border border-[#cdd6d1] bg-white px-3 text-sm outline-none"
            >
              <option value="" disabled>
                Choose a section
              </option>
              {sections.map(([sectionTitle], index) => (
                <option
                  key={sectionTitle}
                  value={sectionId(index, sectionTitle)}
                >
                  {index + 1}. {sectionTitle}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-12 lg:grid-cols-[230px_minmax(0,1fr)]">
            <nav className="hidden lg:block" aria-label={`${title} sections`}>
              <div className="sticky top-24 rounded-2xl border border-[#d2dad5] bg-white p-3">
                {sections.map(([sectionTitle], index) => (
                  <a
                    key={sectionTitle}
                    href={`#${sectionId(index, sectionTitle)}`}
                    className="block rounded-xl px-3 py-2.5 text-xs leading-5 text-[#697872] hover:bg-[#edf2ef] hover:text-[#34584c]"
                  >
                    {index + 1}. {sectionTitle}
                  </a>
                ))}
              </div>
            </nav>

            <article className="min-w-0">
              <div className="rounded-3xl border border-[#ced8d2] bg-[#e4ece7] p-5 text-sm leading-7 text-[#50645d] sm:p-6">
                This document describes the current browser-only Quorvix build.
                Server authentication, payment processing, and cross-device
                storage are not connected.
              </div>
              <div className="mt-10 space-y-12">
                {sections.map(([sectionTitle, body], index) => (
                  <section
                    key={sectionTitle}
                    id={sectionId(index, sectionTitle)}
                    className="scroll-mt-28"
                  >
                    <p className="font-mono text-xs text-[#84918c]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-3 font-serif text-2xl sm:text-3xl">
                      {sectionTitle}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {String(body)
                        .split("\n\n")
                        .map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-sm leading-7 text-[#61716b] sm:text-base sm:leading-8"
                          >
                            {paragraph}
                          </p>
                        ))}
                    </div>
                  </section>
                ))}
              </div>
              <div className="mt-14 flex flex-col gap-5 border-t border-[#cfd7d2] pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#64736e]">
                  {contactLabel}:{" "}
                  <a
                    href="mailto:support@quorvix.com"
                    className="font-semibold text-[#304b42] underline underline-offset-4"
                  >
                    support@quorvix.com
                  </a>
                </p>
                <a
                  href="#legal-top"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#4f7165]"
                >
                  Back to top <ArrowUp size={14} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </PageTransition>
  )
}
