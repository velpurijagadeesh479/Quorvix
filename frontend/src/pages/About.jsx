import {
  BookOpen,
  CheckCircle2,
  Library,
  SlidersHorizontal,
  UserRound,
} from "lucide-react"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import PageTransition from "../components/PageTransition"
import { usePlatform } from "../lib/PlatformContext"
import { R } from "../lib/routes"

export default function About() {
  const { content, plans } = usePlatform()
  const published = content.filter((item) => item.status === "Published")
  const categories = new Set(
    published.map((item) => item.category).filter(Boolean),
  )

  const principles = [
    [
      Library,
      "Controlled publishing",
      "Administrators create records, add full text, and decide when each publication becomes public.",
    ],
    [
      BookOpen,
      "Focused reading",
      "The reader keeps controls close without placing navigation or promotional content inside the text.",
    ],
    [
      SlidersHorizontal,
      "Useful preferences",
      "Readers can control text size, type style, and reading theme from their account.",
    ],
  ]

  return (
    <PageTransition>
      <main className="min-h-screen bg-navy-900 pt-16 text-white">
        <header className="border-b border-navy-700">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_360px] lg:items-end lg:px-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
                About Quorvix
              </p>
              <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.08] sm:text-6xl lg:text-7xl">
                A direct route between published text and the reader.
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-navy-400 sm:text-lg">
                Quorvix combines editorial controls, a searchable catalog, a
                responsive reader, and account tools in one interface.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-navy-700 bg-navy-700">
              {[
                [published.length, "Published"],
                [categories.size, "Categories"],
                [plans.length, "Plans"],
              ].map(([value, label]) => (
                <div key={label} className="bg-navy-800 p-4 text-center sm:p-5">
                  <p className="font-mono text-2xl">{value}</p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-navy-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#718d83]">
              Product principles
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Every control has a clear job.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {principles.map(([Icon, title, copy], index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-3xl border border-navy-700 bg-navy-800 p-6 sm:p-7"
              >
                <div className="flex size-11 items-center justify-center rounded-2xl bg-[#e5ece8] text-[#537568]">
                  <Icon size={19} />
                </div>
                <h3 className="mt-7 font-serif text-2xl">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-navy-400">{copy}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="border-y border-navy-700 bg-navy-800">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#718d83]">
                  How it works
                </p>
                <h2 className="mt-4 font-serif text-3xl">
                  One publishing workflow.
                </h2>
                <p className="mt-4 text-sm leading-7 text-navy-400">
                  Content moves through the platform without sample records or
                  hidden states.
                </p>
              </div>
              <ol className="space-y-3">
                {[
                  [
                    "Create",
                    "An administrator adds the title, author, category, summary, and publication text.",
                  ],
                  [
                    "Review",
                    "The record stays as a draft until its text is ready for readers.",
                  ],
                  [
                    "Publish",
                    "Publishing adds the record to Browse and makes its reader view available.",
                  ],
                  [
                    "Read",
                    "Reader activity appears in the account dashboard after a publication opens.",
                  ],
                ].map(([title, copy], index) => (
                  <li
                    key={title}
                    className="grid gap-4 rounded-2xl border border-navy-700 bg-white p-5 sm:grid-cols-[44px_1fr] sm:items-start"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#e5ece8] font-mono text-sm text-[#42685b]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-navy-400">
                        {copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="grid gap-8 rounded-3xl border border-navy-700 bg-[#e8eee9] p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex items-center gap-3 text-[#547568]">
                <UserRound size={19} />
                <CheckCircle2 size={18} />
              </div>
              <h2 className="mt-5 font-serif text-3xl">
                Explore the platform directly.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5f706a]">
                Browse public records or continue with an email to open the
                reader dashboard.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to={R.browse}
                className="inline-flex h-12 items-center justify-center rounded-2xl border border-[#9eafa8] bg-white px-5 font-semibold"
              >
                Browse catalog
              </Link>
              <Link
                to={R.login}
                className="inline-flex h-12 items-center justify-center rounded-2xl bg-[#304b42] px-5 font-semibold text-[#f8fbf9]"
              >
                Reader access
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  )
}
