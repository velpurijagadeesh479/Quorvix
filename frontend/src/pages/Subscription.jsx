import { Check, CheckCircle2, ChevronDown, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import PageTransition from "../components/PageTransition"
import { useAuth } from "../lib/AuthContext"
import { usePlatform } from "../lib/PlatformContext"

export default function Subscription() {
  const { session, updateSession } = useAuth()
  const { plans, fetchPlans, log } = usePlatform()
  const [billing, setBilling] = useState("monthly")
  const [pending, setPending] = useState(null)
  const [notice, setNotice] = useState("")
  const [detailsOpen, setDetailsOpen] = useState(false)
  const currentPlan = plans.find((plan) => plan.name === session?.plan)

  useEffect(() => {
    if (fetchPlans) fetchPlans()
  }, [])

  async function confirmPlan() {
    if (!pending) return
    const planSlug = pending.slug || pending.name.toLowerCase()
    
    // Wire subscription to backend access-service
    try {
      if (session?.id) {
        await fetch("http://localhost:8080/api/access/subscriptions/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: session.id, planSlug }),
        })
      }
    } catch (err) {
      console.warn("Unable to sync subscription to access-service:", err)
    }

    updateSession({ plan: pending.name })
    log("Changed plan", pending.name)
    setNotice(`Plan changed to ${pending.name}.`)
    setPending(null)
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-navy-900 pb-24 pt-16 text-white">
        <header className="border-b border-navy-700">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <p className="text-xs uppercase tracking-[0.2em] text-[#718d83]">
              Subscription
            </p>
            <div className="mt-4 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <h1 className="font-serif text-4xl sm:text-5xl">
                  Manage your plan
                </h1>
                <p className="mt-4 max-w-xl text-sm leading-7 text-navy-400">
                  Review plan access and save the plan attached to your browser
                  profile.
                </p>
              </div>
              <div className="inline-flex w-fit rounded-2xl border border-navy-700 bg-white p-1">
                {[
                  ["monthly", "Monthly"],
                  ["annual", "Annual total"],
                ].map(([value, label]) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() => setBilling(value)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                      billing === value
                        ? "bg-[#304b42] text-[#f8fbf9]"
                        : "text-[#71817b]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          {notice && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className="mb-6 flex items-start gap-3 rounded-2xl border border-[#bdd2c8] bg-[#e4efe9] p-4 text-sm text-[#3f6759]"
            >
              <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
              {notice}
            </motion.div>
          )}

          <section className="rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setDetailsOpen((value) => !value)}
              className="flex w-full items-center justify-between gap-4 text-left"
              aria-expanded={detailsOpen}
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-navy-500">
                  Current plan
                </p>
                <h2 className="mt-2 font-serif text-2xl">
                  {currentPlan?.name || session?.plan || "Reader"}
                </h2>
              </div>
              <ChevronDown
                size={18}
                className={`transition-transform ${
                  detailsOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {detailsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 grid gap-5 border-t border-navy-700 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-navy-500">Description</p>
                      <p className="mt-2 text-sm leading-6 text-navy-400">
                        {currentPlan?.description ||
                          "Plan information is unavailable."}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-navy-500">Stored billing</p>
                      <p className="mt-2 text-sm text-navy-400">
                        No payment method or invoice is stored.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {plans.map((plan) => {
              const isCurrent = session?.plan === plan.name
              const price =
                billing === "annual"
                  ? plan.priceMonthly * 12
                  : plan.priceMonthly
              return (
                <article
                  key={plan.id}
                  className={`flex flex-col rounded-3xl border p-6 ${
                    isCurrent
                      ? "border-[#78988c] bg-[#e7efea]"
                      : "border-navy-700 bg-navy-800"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-serif text-3xl">{plan.name}</h2>
                    {isCurrent && (
                      <span className="rounded-full bg-white px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-[#4d7064]">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-navy-400">
                    {plan.description}
                  </p>
                  <p className="mt-6 break-words font-mono text-3xl">
                    ₹{price.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-1 text-xs text-navy-500">
                    {billing === "annual" ? "for twelve months" : "per month"}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-navy-700 pt-5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-2 text-sm leading-6 text-navy-300"
                      >
                        <Check
                          size={14}
                          className="mt-1 shrink-0 text-[#5f8578]"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setPending(plan)
                      setNotice("")
                    }}
                    disabled={isCurrent}
                    className="mt-7 h-11 rounded-xl border border-[#9fb2aa] px-4 font-semibold text-[#36584d] hover:bg-white disabled:cursor-default disabled:border-transparent disabled:bg-white/60 disabled:text-[#8b9994]"
                  >
                    {isCurrent ? "Selected" : `Choose ${plan.name}`}
                  </button>
                </article>
              )
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-navy-700 bg-[#f0f2ef] p-4 text-xs leading-6 text-navy-500 sm:p-5">
            Plan changes in this interface update browser storage only. No
            payment is collected and no recurring subscription starts.
          </div>
        </div>

        <AnimatePresence>
          {pending && (
            <motion.div
              className="fixed inset-0 z-[70] flex items-end justify-center bg-black/30 p-0 backdrop-blur-sm sm:items-center sm:p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPending(null)}
            >
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                onClick={(event) => event.stopPropagation()}
                className="w-full rounded-t-3xl border border-navy-700 bg-white p-6 text-[#263a34] shadow-2xl sm:max-w-md sm:rounded-3xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-serif text-2xl">Confirm plan</h2>
                  <button
                    type="button"
                    onClick={() => setPending(null)}
                    className="rounded-full p-2 text-navy-500 hover:bg-[#edf1ee]"
                    aria-label="Close confirmation"
                  >
                    <X size={17} />
                  </button>
                </div>
                <p className="mt-4 text-sm leading-7 text-navy-400">
                  Change your saved plan from {session?.plan} to {pending.name}?
                  This does not process a payment.
                </p>
                <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setPending(null)}
                    className="h-11 rounded-xl border border-navy-700 px-5 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={confirmPlan}
                    className="h-11 rounded-xl bg-[#304b42] px-5 font-semibold text-[#f8fbf9]"
                  >
                    Confirm {pending.name}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </PageTransition>
  )
}
