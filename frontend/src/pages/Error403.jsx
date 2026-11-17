import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Lock, ArrowLeft, CreditCard } from "lucide-react"
import PageTransition from "../components/PageTransition"
import Footer from "../components/Footer"
import { R } from "../lib/routes"

export default function Error403() {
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
            <div className="relative mb-8">
              <p className="font-serif font-bold text-[9rem] leading-none text-navy-100 select-none">
                403
              </p>
              <div className="absolute inset-0 flex items-center justify-center">
                <Lock size={44} className="text-navy-900/20" />
              </div>
            </div>

            <div className="flex justify-center mb-4">
              <span className="block w-10 h-0.5 bg-amber-500" />
            </div>

            <h1 className="font-serif text-2xl font-bold text-navy-900 mb-3">
              Access restricted
            </h1>
            <p className="text-muted text-base leading-relaxed mb-8 max-w-sm mx-auto">
              This title is available to Quorvix subscribers only. Upgrade your
              plan to unlock the full catalog, including this work.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={R.user.subscription}
                className="flex items-center gap-2 px-6 py-3 bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
              >
                <CreditCard size={15} />
                View plans
              </Link>
              <Link
                to={R.browse}
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-ink-light text-sm font-medium hover:bg-cream-100 transition-colors"
              >
                <ArrowLeft size={15} />
                Browse free titles
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </PageTransition>
  )
}
