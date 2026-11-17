import {
  BookOpen,
  ChevronDown,
  CircleUserRound,
  CreditCard,
  Mail,
  Search,
  ShieldCheck,
  X,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import PageTransition from "../components/PageTransition"
import { R } from "../lib/routes"

const groups = [
  {
    id: "access",
    label: "Access",
    icon: ShieldCheck,
    articles: [
      [
        "How do I continue with my email?",
        "Open reader or administrator access, enter an email containing @ and a dot, then complete Orbit Check.",
      ],
      [
        "Does Quorvix require a password?",
        "No. This browser build checks the email format and Orbit Check. It does not create or store a password.",
      ],
      [
        "Why does Orbit Check restart?",
        "Releasing before the progress reaches 100 percent restarts the check. After completion, it stays complete while you continue.",
      ],
    ],
  },
  {
    id: "reading",
    label: "Reading",
    icon: BookOpen,
    articles: [
      [
        "How do I find a publication?",
        "Use Browse to search by title, author, or summary. You can filter by category, sort the results, and switch between grid and list views.",
      ],
      [
        "Why is the catalog empty?",
        "Browse only shows records marked Published by an administrator. Drafts stay inside the admin content area.",
      ],
      [
        "How do reading preferences work?",
        "Open Account, choose Reading preferences, and save your text size, type style, and theme. The reader uses those settings the next time it opens.",
      ],
    ],
  },
  {
    id: "account",
    label: "Account",
    icon: CircleUserRound,
    articles: [
      [
        "How do I update my name or email?",
        "Open Account and use Profile. Email changes must include @ and a dot.",
      ],
      [
        "Where is my information stored?",
        "Without a connected backend, profiles, content, plans, settings, and activity stay in this browser's local storage.",
      ],
      [
        "Can I export my browser data?",
        "Yes. Open Account, choose Data controls, then download the JSON export.",
      ],
    ],
  },
  {
    id: "plans",
    label: "Plans",
    icon: CreditCard,
    articles: [
      [
        "How do I change my plan?",
        "Open Subscription from the account navigation, select a plan, review the choice, and confirm it.",
      ],
      [
        "Does changing a plan take payment?",
        "No. The current browser build saves the selected plan but does not collect or process payment information.",
      ],
    ],
  },
]

export default function Help() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [open, setOpen] = useState(null)

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return groups
      .filter((group) => category === "all" || category === group.id)
      .map((group) => ({
        ...group,
        articles: group.articles.filter(([question, answer]) =>
          `${question} ${answer}`.toLowerCase().includes(normalized),
        ),
      }))
      .filter((group) => group.articles.length)
  }, [query, category])

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#f3efe7] pt-16 text-[#12213a]">
        <header className="border-b border-[#d6cec1] px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#718d83]">
              Help center
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl">
              What do you need help with?
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#687873]">
              Search access, reading, account, and plan instructions.
            </p>
            <label className="relative mx-auto mt-8 block max-w-2xl">
              <span className="sr-only">Search help articles</span>
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#788983]"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-14 w-full rounded-2xl border border-[#cbd5d0] bg-white pl-12 pr-12 text-[#263a34] shadow-[0_14px_40px_rgba(55,72,66,0.07)] outline-none focus:border-[#78988c]"
                aria-label="Search help"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-[#788983] hover:bg-[#edf2ef]"
                  aria-label="Clear help search"
                >
                  <X size={16} />
                </button>
              )}
            </label>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm ${
                category === "all"
                  ? "border-[#78988c] bg-[#e2ebe6] text-[#35584c]"
                  : "border-[#cfd7d2] bg-white text-[#6b7b75]"
              }`}
            >
              All topics
            </button>
            {groups.map((group) => (
              <button
                type="button"
                key={group.id}
                onClick={() => setCategory(group.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm ${
                  category === group.id
                    ? "border-[#78988c] bg-[#e2ebe6] text-[#35584c]"
                    : "border-[#cfd7d2] bg-white text-[#6b7b75]"
                }`}
              >
                <group.icon size={14} />
                {group.label}
              </button>
            ))}
          </div>

          {results.length ? (
            <div className="mt-8 space-y-10">
              {results.map((group) => (
                <section key={group.id}>
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-xl bg-[#e2ebe6] text-[#55776b]">
                      <group.icon size={16} />
                    </div>
                    <h2 className="font-serif text-2xl">{group.label}</h2>
                    <span className="text-xs text-[#8b9893]">
                      {group.articles.length}
                    </span>
                  </div>
                  <div className="mt-4 overflow-hidden rounded-3xl border border-[#d1d8d4] bg-white">
                    {group.articles.map(([question, answer], index) => {
                      const key = `${group.id}-${question}`
                      const expanded = open === key
                      return (
                        <article
                          key={question}
                          className="border-b border-[#dde2df] last:border-0"
                        >
                          <button
                            type="button"
                            onClick={() => setOpen(expanded ? null : key)}
                            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-semibold sm:px-6"
                            aria-expanded={expanded}
                          >
                            {question}
                            <ChevronDown
                              size={17}
                              className={`shrink-0 text-[#71817b] transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {expanded && (
                              <motion.p
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden px-5 pb-5 text-sm leading-7 text-[#64736e] sm:px-6"
                              >
                                {answer}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </article>
                      )
                    })}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-[#d1d8d4] bg-white p-10 text-center">
              <Search size={22} className="mx-auto text-[#899790]" />
              <h2 className="mt-4 font-serif text-2xl">No matching answer</h2>
              <p className="mt-2 text-sm text-[#6b7974]">
                Clear the search or choose another topic.
              </p>
            </div>
          )}

          <section className="mt-14 grid gap-6 rounded-3xl bg-[#dfe9e3] p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <Mail size={19} className="text-[#55776b]" />
              <h2 className="mt-4 font-serif text-2xl">Still need help?</h2>
              <p className="mt-2 text-sm leading-6 text-[#61716b]">
                Send a message through the contact page or email support.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to={R.contact}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#304b42] px-5 font-semibold text-[#f8fbf9]"
              >
                Contact support
              </Link>
              <a
                href="mailto:support@quorvix.com"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#aebcb5] bg-white px-5 font-semibold"
              >
                Email
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </PageTransition>
  )
}
