import { Check, ChevronDown, Minus } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import PageTransition from "../components/PageTransition"
import { useAuth } from "../lib/AuthContext"
import { usePlatform } from "../lib/PlatformContext"
import { R } from "../lib/routes"

const questions = [
  [
    "Does choosing a plan charge a payment method?",
    "No. This browser build records a plan choice only. It does not collect or process payment details.",
  ],
  [
    "Can I change plans later?",
    "Yes. Signed-in readers can change their saved plan from the Subscription page.",
  ],
  [
    "How does annual billing display work?",
    "Annual mode shows the exact cost of twelve monthly periods. No discount is applied unless an administrator changes the plan prices.",
  ],
]

export default function Pricing() {
  const { plans, fetchPlans } = usePlatform()
  const { session } = useAuth()
  const [billing, setBilling] = useState("monthly")
  const [openQuestion, setOpenQuestion] = useState(null)
  const allFeatures = [...new Set(plans.flatMap((plan) => plan.features))]

  useEffect(() => {
    if (fetchPlans) fetchPlans()
  }, [])

  return (
    <PageTransition>
      <main className="min-h-screen bg-navy-900 pb-24 pt-16 text-white">
        <header className="border-b border-navy-700">
          <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-10">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400">
              Pricing
            </p>
            <h1 className="mx-auto mt-5 max-w-4xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Access for personal reading, research, and teams.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-navy-400 sm:text-base">
              Compare the plan settings managed in Quorvix. Prices shown here
              match the administrator subscription controls.
            </p>
            <div className="mx-auto mt-8 inline-flex rounded-2xl border border-navy-700 bg-white p-1">
              {[
                ["monthly", "Monthly"],
                ["annual", "Annual total"],
              ].map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setBilling(value)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors sm:px-5 ${
                    billing === value
                      ? "bg-[#304b42] text-[#f8fbf9]"
                      : "text-[#70817b]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
          <div className="grid gap-4 lg:grid-cols-3">
            {plans.map((plan, index) => {
              const price =
                billing === "annual"
                  ? plan.priceMonthly * 12
                  : plan.priceMonthly
              return (
                <motion.article
                  key={plan.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                  className="flex min-w-0 flex-col rounded-3xl border border-navy-700 bg-navy-800 p-6 sm:p-8"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#718d83]">
                      {plan.id}
                    </p>
                    <h2 className="mt-3 font-serif text-3xl">{plan.name}</h2>
                    <p className="mt-3 min-h-12 text-sm leading-6 text-navy-400">
                      {plan.description}
                    </p>
                  </div>
                  <div className="mt-7 border-y border-navy-700 py-6">
                    <p className="break-words font-mono text-3xl sm:text-4xl">
                      ₹{price.toLocaleString("en-IN")}
                    </p>
                    <p className="mt-2 text-xs text-navy-500">
                      {billing === "annual" ? "for twelve months" : "per month"}
                    </p>
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 text-sm leading-6 text-navy-300"
                      >
                        <Check
                          size={15}
                          className="mt-1 shrink-0 text-[#5f8578]"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={session ? R.user.subscription : R.login}
                    className="mt-8 inline-flex h-12 items-center justify-center rounded-2xl border border-[#9fb2aa] px-4 font-semibold text-[#36584d] transition-colors hover:bg-[#e6ede9]"
                  >
                    {session ? "Manage this plan" : "Continue with email"}
                  </Link>
                </motion.article>
              )
            })}
          </div>

          <section className="mt-20 hidden md:block">
            <div className="mb-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[#718d83]">
                Comparison
              </p>
              <h2 className="mt-3 font-serif text-3xl">Compare plan access</h2>
            </div>
            <div className="overflow-hidden rounded-3xl border border-navy-700 bg-navy-800">
              <div
                className="grid border-b border-navy-700 bg-[#f0f3f0]"
                style={{
                  gridTemplateColumns: `minmax(220px,1.4fr) repeat(${plans.length},minmax(140px,1fr))`,
                }}
              >
                <div className="p-4 text-xs font-semibold uppercase tracking-wider text-navy-500">
                  Access
                </div>
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className="border-l border-navy-700 p-4 text-sm font-semibold"
                  >
                    {plan.name}
                  </div>
                ))}
              </div>
              {allFeatures.map((feature) => (
                <div
                  key={feature}
                  className="grid border-b border-navy-700 last:border-0"
                  style={{
                    gridTemplateColumns: `minmax(220px,1.4fr) repeat(${plans.length},minmax(140px,1fr))`,
                  }}
                >
                  <div className="p-4 text-sm text-navy-400">{feature}</div>
                  {plans.map((plan) => (
                    <div
                      key={plan.id}
                      className="flex items-center border-l border-navy-700 p-4"
                    >
                      {plan.features.includes(feature) ? (
                        <Check size={16} className="text-[#5f8578]" />
                      ) : (
                        <Minus size={16} className="text-navy-500" />
                      )}
                      <span className="sr-only">
                        {plan.features.includes(feature)
                          ? "Included"
                          : "Not included"}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto mt-20 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#718d83]">
              Questions
            </p>
            <h2 className="mt-3 font-serif text-3xl">Pricing details</h2>
            <div className="mt-7 border-t border-navy-700">
              {questions.map(([question, answer], index) => (
                <article key={question} className="border-b border-navy-700">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenQuestion(openQuestion === index ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold"
                    aria-expanded={openQuestion === index}
                  >
                    {question}
                    <ChevronDown
                      size={17}
                      className={`shrink-0 transition-transform ${
                        openQuestion === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openQuestion === index && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pb-5 text-sm leading-7 text-navy-400"
                      >
                        {answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </PageTransition>
  )
}
