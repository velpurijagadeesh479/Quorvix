import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, Search, BookOpen } from "lucide-react"
import PageTransition from "../components/PageTransition"
import Footer from "../components/Footer"
import { R } from "../lib/routes"

export default function Error404() {
  return (
    <PageTransition>
      <div
        className="min-h-screen bg-cream-50 flex items-center justify-center px-4"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <div className="max-w-lg w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Large typographic 404 */}
            <div className="relative mb-8">
              <p className="font-serif font-bold text-[9rem] leading-none text-navy-100 select-none">
                404
              </p>
              <div className="absolute inset-0 flex items-center justify-center">
                <BookOpen size={48} className="text-navy-900/20" />
              </div>
            </div>

            <div
              className="accent-rule mx-auto"
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "1rem",
              }}
            >
              <span className="block w-10 h-0.5 bg-amber-500" />
            </div>

            <h1 className="font-serif text-2xl font-bold text-navy-900 mb-3">
              Page not found
            </h1>
            <p className="text-muted text-base leading-relaxed mb-8 max-w-sm mx-auto">
              The page you're looking for has either been moved, removed, or
              never existed. Like a book returned to the wrong shelf.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={R.home}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <ArrowLeft size={15} />
                Back to home
              </Link>
              <Link
                to={R.browse}
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-ink-light text-sm font-medium hover:bg-cream-100 transition-colors"
              >
                <Search size={15} />
                Browse catalog
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  )
}
