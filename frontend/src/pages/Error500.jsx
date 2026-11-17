import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { RefreshCw, ArrowLeft, AlertTriangle } from "lucide-react"
import PageTransition from "../components/PageTransition"
import Footer from "../components/Footer"
import { R } from "../lib/routes"

export default function Error500() {
  return (
    <PageTransition>
      <div
        className="min-h-screen bg-navy-900 flex items-center justify-center px-4"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        <div className="max-w-lg w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative mb-8">
              <p className="font-serif font-bold text-[9rem] leading-none text-navy-800 select-none">
                500
              </p>
              <div className="absolute inset-0 flex items-center justify-center">
                <AlertTriangle size={44} className="text-amber-400/40" />
              </div>
            </div>

            <div className="flex justify-center mb-4">
              <span className="block w-10 h-0.5 bg-amber-400" />
            </div>

            <h1 className="font-serif text-2xl font-bold text-white mb-3">
              Something went wrong
            </h1>
            <p className="text-navy-300 text-base leading-relaxed mb-8 max-w-sm mx-auto">
              Our servers encountered an unexpected error. The issue has been
              logged and our team has been notified. Please try again in a
              moment.
            </p>

            <div className="font-mono text-xs text-navy-600 bg-navy-950/50 border border-navy-800 rounded-lg px-5 py-3 mb-8 text-left max-w-xs mx-auto">
              <span className="text-red-400">ERR</span> Internal server error
              <br />
              <span className="text-navy-500">
                Trace ID: QVX-20250315-88210
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => window.location.reload()}
                className="flex items-center gap-2 px-6 py-3 bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <RefreshCw size={15} />
                Try again
              </button>
              <Link
                to={R.home}
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-navy-700 text-navy-200 text-sm font-medium hover:border-navy-500 hover:text-white transition-colors"
              >
                <ArrowLeft size={15} />
                Back to home
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  )
}
