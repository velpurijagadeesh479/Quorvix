import {
  ArrowUpDown,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react"
import { motion } from "framer-motion"
import { useEffect, useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import Footer from "../components/Footer"
import PageTransition from "../components/PageTransition"
import { usePlatform } from "../lib/PlatformContext"
import { R } from "../lib/routes"

export const OFFICIAL_CATEGORIES = [
  "Science and Technology",
  "Arts and Humanities",
  "Social Sciences",
  "Medicine and Health Sciences",
]

export default function Browse({ portal = false }) {
  const { content, fetchContent } = usePlatform()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get("q") || "")
  const [sort, setSort] = useState("newest")
  const [view, setView] = useState("grid")
  const category = params.get("category") || "all"

  useEffect(() => {
    if (fetchContent) fetchContent()
  }, [])
  const published = content.filter((item) => item.status === "Published")
  const categories = OFFICIAL_CATEGORIES

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return published
      .filter(
        (item) =>
          (category === "all" || item.category === category) &&
          (!q ||
            `${item.title} ${item.author} ${item.summary || ""}`
              .toLowerCase()
              .includes(q)),
      )
      .sort((a, b) => {
        if (sort === "title") return a.title.localeCompare(b.title)
        if (sort === "author") return a.author.localeCompare(b.author)
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      })
  }, [published, category, query, sort])

  function chooseCategory(nextCategory) {
    const next = new URLSearchParams(params)
    if (nextCategory === "all") next.delete("category")
    else next.set("category", nextCategory)
    setParams(next)
  }

  function clearFilters() {
    setQuery("")
    setSort("newest")
    setParams({})
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-navy-900 pb-20 pt-16 text-white">
        <header className="border-b border-navy-700">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
              Catalog
            </p>
            <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end">
              <div>
                <h1 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                  Browse publications
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-navy-400 sm:text-base">
                  Search every publication released by the editorial team.
                  Filters update the catalog immediately.
                </p>
              </div>
              <p className="text-sm text-navy-500 lg:text-right">
                {published.length} published{" "}
                {published.length === 1 ? "record" : "records"}
              </p>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
          <div className="rounded-3xl border border-navy-700 bg-navy-800 p-4 sm:p-5">
            <form
              className="flex min-w-0 items-center rounded-2xl border border-navy-700 bg-white px-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <Search size={18} className="shrink-0 text-navy-500" />
              <label htmlFor="catalog-search" className="sr-only">
                Search catalog
              </label>
              <input
                id="catalog-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-13 min-w-0 flex-1 bg-transparent px-3 text-[#263a34] outline-none"
                aria-label="Search by title, author, or summary"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded-full p-2 text-navy-500 hover:bg-[#edf1ee]"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </form>

            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex min-w-0 items-center gap-2 overflow-x-auto pb-1">
                <SlidersHorizontal
                  size={15}
                  className="mr-1 shrink-0 text-navy-500"
                />
                {["all", ...categories].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => chooseCategory(item)}
                    className={`shrink-0 rounded-full border px-3 py-2 text-xs capitalize transition-colors ${
                      category === item
                        ? "border-[#6f8f83] bg-[#e4ece8] text-[#29473d]"
                        : "border-navy-700 text-navy-400 hover:border-[#9eafa8]"
                    }`}
                  >
                    {item === "all" ? "All categories" : item}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <label className="flex min-w-0 items-center gap-2 text-xs text-navy-500">
                  <ArrowUpDown size={14} className="shrink-0" />
                  <span className="sr-only sm:not-sr-only">Sort</span>
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    className="h-10 rounded-xl border border-navy-700 bg-white px-3 text-sm text-[#263a34] outline-none"
                  >
                    <option value="newest">Newest</option>
                    <option value="title">Title</option>
                    <option value="author">Author</option>
                  </select>
                </label>
                <div className="flex rounded-xl border border-navy-700 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setView("grid")}
                    className={`rounded-lg p-2 ${
                      view === "grid"
                        ? "bg-[#e4ece8] text-[#365d50]"
                        : "text-navy-500"
                    }`}
                    aria-label="Grid view"
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("list")}
                    className={`rounded-lg p-2 ${
                      view === "list"
                        ? "bg-[#e4ece8] text-[#365d50]"
                        : "text-navy-500"
                    }`}
                    aria-label="List view"
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-navy-500">
              {results.length} {results.length === 1 ? "result" : "results"}
            </p>
            {(query || category !== "all" || sort !== "newest") && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-medium text-[#587b70] underline underline-offset-4"
              >
                Clear filters
              </button>
            )}
          </div>

          {results.length ? (
            <motion.div
              layout
              className={
                view === "grid"
                  ? "mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                  : "mt-5 space-y-3"
              }
            >
              {results.map((item, index) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.04, 0.24) }}
                >
                  <Link
                    to={portal ? R.user.content(item.id) : R.content(item.id)}
                    className={`group flex min-w-0 border border-navy-700 bg-navy-800 transition-all hover:-translate-y-0.5 hover:border-[#a9b9b2] ${
                      view === "grid"
                        ? "h-full flex-col rounded-3xl p-6 sm:p-7"
                        : "flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#6f8f83]">
                        {item.category}
                      </p>
                      <h2
                        className={`break-words font-serif group-hover:text-[#476d61] ${
                          view === "grid" ? "mt-8 text-2xl" : "mt-2 text-xl"
                        }`}
                      >
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm text-navy-400">
                        {item.author}
                      </p>
                      {item.summary && view === "grid" && (
                        <p className="mt-6 line-clamp-3 text-sm leading-6 text-navy-300">
                          {item.summary}
                        </p>
                      )}
                    </div>
                    <span className="mt-6 shrink-0 text-xs font-semibold text-[#68887d] sm:mt-0">
                      View publication
                    </span>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <div className="mt-5 rounded-3xl border border-navy-700 bg-navy-800 px-5 py-16 text-center sm:px-8">
              <Search size={24} className="mx-auto text-navy-500" />
              <h2 className="mt-5 font-serif text-2xl">
                {published.length
                  ? "No matching publications"
                  : "Catalog is empty"}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-navy-400">
                {published.length
                  ? "Change the search or category to see other publications."
                  : "Publications appear here after an administrator adds text and marks it as published."}
              </p>
              {published.length > 0 && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-xl border border-navy-700 px-4 py-2 text-sm font-semibold"
                >
                  Reset catalog
                </button>
              )}
            </div>
          )}
        </div>
      </main>
      {!portal && <Footer />}
    </PageTransition>
  )
}
