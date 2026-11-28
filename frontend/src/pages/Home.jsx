import { ArrowRight, BookOpen, Library, ShieldCheck } from "lucide-react"
import { useEffect } from "react"
import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import PageTransition from "../components/PageTransition"
import { R } from "../lib/routes"
import { usePlatform } from "../lib/PlatformContext"

export default function Home() {
  const { content, fetchContent } = usePlatform()
  const published = content.filter((item) => item.status === "Published")

  useEffect(() => {
    if (fetchContent) fetchContent()
  }, [])

  return (
    <PageTransition>
      <main className="min-h-screen bg-navy-950 pt-16 text-white">
        <section className="border-b border-navy-800">
          <div className="mx-auto grid min-h-[70vh] max-w-7xl items-end gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_360px] lg:px-12 lg:py-28">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
                Digital publishing and reading
              </p>
              <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
                A clear place to publish, find, and read serious work.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-navy-300">
                Quorvix gives readers one library and gives editorial teams one
                place to manage access.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={R.browse}
                  className="inline-flex h-12 items-center justify-center gap-2 bg-amber-500 px-6 font-semibold text-navy-950 hover:bg-amber-400"
                >
                  Browse publications <ArrowRight size={16} />
                </Link>
                <Link
                  to={R.pricing}
                  className="inline-flex h-12 items-center justify-center border border-navy-600 px-6 font-semibold text-white hover:border-navy-400"
                >
                  View pricing
                </Link>
              </div>
            </div>
            <div className="border-t border-navy-700 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-mono text-4xl text-white">
                {published.length}
              </p>
              <p className="mt-2 text-sm text-navy-400">
                Publications currently available
              </p>
            </div>
          </div>
        </section>

        <section className="bg-navy-900">
          <div className="mx-auto grid max-w-7xl gap-px bg-navy-700 px-5 sm:px-8 md:grid-cols-3 lg:px-12">
            {[
              [
                BookOpen,
                "Focused reader",
                "Adjustable type and a clean reading view.",
              ],
              [
                Library,
                "Managed catalog",
                "Editorial teams control every published record.",
              ],
              [
                ShieldCheck,
                "Account controls",
                "Readers manage profile and plan details in one place.",
              ],
            ].map(([Icon, title, copy]) => (
              <article key={title} className="bg-navy-900 px-6 py-12">
                <Icon size={22} className="mb-8 text-amber-400" />
                <h2 className="font-serif text-2xl">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-navy-400">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-navy-800">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
            <p className="text-xs uppercase tracking-[0.2em] text-navy-500">
              Current catalog
            </p>
            <div className="mt-5 flex flex-col items-start justify-between gap-6 border-t border-navy-700 pt-8 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl">
                  {published.length
                    ? `${published.length} publications ready to read.`
                    : "The catalog is ready for its first publication."}
                </h2>
                <p className="mt-3 max-w-xl text-navy-400">
                  Quorvix only shows records published by an administrator.
                </p>
              </div>
              <Link
                to={R.browse}
                className="text-sm text-amber-400 hover:text-amber-300"
              >
                Open catalog
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  )
}
