import {
  ArrowRight,
  BookOpen,
  Clock3,
  CreditCard,
  Settings,
  Sparkles,
} from "lucide-react"
import { motion } from "framer-motion"
import { useEffect } from "react"
import { Link } from "react-router-dom"
import PageTransition from "../components/PageTransition"
import { useAuth } from "../lib/AuthContext"
import { usePlatform } from "../lib/PlatformContext"
import { R } from "../lib/routes"

export default function Dashboard() {
  const { session } = useAuth()
  const { content, activity, fetchContent, fetchActivity } = usePlatform()

  useEffect(() => {
    if (fetchContent) fetchContent()
    if (fetchActivity) fetchActivity()
  }, [])

  const published = content.filter((item) => item.status === "Published")
  const readingActivity = activity
    .filter(
      (entry) =>
        entry.action &&
        (entry.action.toLowerCase().includes("opened") ||
          entry.action.toLowerCase().includes("read"))
    )
    .slice(0, 10)
  const firstName =
    session?.name && !session.name.includes("@")
      ? session.name.split(" ")[0]
      : "Reader"

  const metrics = [
    [BookOpen, published.length, "Available publications"],
    [Clock3, readingActivity.length, "Recent opens"],
    [CreditCard, session?.plan || "Reader", "Current plan"],
  ]

  return (
    <PageTransition>
      <main className="min-h-screen bg-navy-900 pb-20 pt-16 text-white">
        <header className="border-b border-navy-700">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
            <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#718d83]">
                  Reader dashboard
                </p>
                <h1 className="mt-3 break-words font-serif text-4xl sm:text-5xl">
                  Welcome, {firstName}
                </h1>
                <p className="mt-3 break-all text-sm text-navy-400">
                  {session?.email}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to={R.user.browse}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#304b42] px-5 font-semibold text-[#f8fbf9]"
                >
                  Browse catalog <ArrowRight size={15} />
                </Link>
                <Link
                  to={R.user.account}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-navy-700 bg-white px-5 font-semibold"
                >
                  <Settings size={15} /> Account
                </Link>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
          <div className="grid gap-4 sm:grid-cols-3">
            {metrics.map(([Icon, value, label], index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-6"
              >
                <div className="flex size-10 items-center justify-center rounded-2xl bg-[#e4ece8] text-[#55776b]">
                  <Icon size={17} />
                </div>
                <p className="mt-6 break-words font-mono text-2xl sm:text-3xl">
                  {value}
                </p>
                <p className="mt-2 text-sm text-navy-400">{label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <section className="min-w-0 rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#718d83]">
                    Library
                  </p>
                  <h2 className="mt-2 font-serif text-2xl">
                    Available to read
                  </h2>
                </div>
                <Link
                  to={R.user.browse}
                  className="text-sm font-semibold text-[#5f8176]"
                >
                  View all
                </Link>
              </div>
              {published.length ? (
                <div className="mt-5 divide-y divide-navy-700">
                  {published.slice(0, 6).map((item) => (
                    <Link
                      key={item.id}
                      to={R.user.content(item.id)}
                      className="group grid min-w-0 gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-serif text-lg group-hover:text-[#527468]">
                          {item.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-navy-500">
                          {item.author}
                        </p>
                      </div>
                      <span className="text-xs capitalize text-navy-500">
                        {item.category}
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl bg-[#f1f3f0] p-8 text-center">
                  <BookOpen size={22} className="mx-auto text-navy-500" />
                  <p className="mt-4 font-semibold">
                    No publications available
                  </p>
                  <p className="mt-2 text-sm leading-6 text-navy-500">
                    Published records will appear here automatically.
                  </p>
                </div>
              )}
            </section>

            <div className="space-y-6">
              <section className="rounded-3xl border border-navy-700 bg-[#e5ece8] p-5 sm:p-6">
                <Sparkles size={18} className="text-[#55776b]" />
                <p className="mt-5 text-xs uppercase tracking-wider text-[#6d827a]">
                  Current plan
                </p>
                <h2 className="mt-2 font-serif text-3xl">
                  {session?.plan || "Reader"}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#667871]">
                  Your saved plan controls the account label in this browser.
                </p>
                <Link
                  to={R.user.subscription}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#365d50]"
                >
                  Manage plan <ArrowRight size={14} />
                </Link>
              </section>

              <section className="rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-6">
                <h2 className="font-serif text-xl">Recent reading</h2>
                {readingActivity.length ? (
                  <div className="mt-4 divide-y divide-navy-700">
                    {readingActivity.slice(0, 4).map((entry) => (
                      <div key={entry.id} className="py-3">
                        <p className="truncate text-sm font-medium">
                          {entry.target}
                        </p>
                        <time className="mt-1 block text-xs text-navy-500">
                          {new Date(entry.time).toLocaleString()}
                        </time>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-sm leading-6 text-navy-500">
                    Open a publication to start your reading history.
                  </p>
                )}
              </section>
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  )
}
