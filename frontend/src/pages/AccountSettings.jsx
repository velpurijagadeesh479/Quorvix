import {
  BookOpen,
  CheckCircle2,
  Database,
  Download,
  Eraser,
  UserRound,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import PageTransition from "../components/PageTransition"
import { useAuth } from "../lib/AuthContext"
import { usePlatform } from "../lib/PlatformContext"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function loadPreferences() {
  try {
    return (
      JSON.parse(localStorage.getItem("qvx_preferences")) || {
        theme: "light",
        fontSize: 18,
        fontFamily: "serif",
      }
    )
  } catch {
    return { theme: "light", fontSize: 18, fontFamily: "serif" }
  }
}

export default function AccountSettings() {
  const { session, users, updateSession, fetchUsers } = useAuth()
  const { content, plans, activity, setActivity, fetchActivity } = usePlatform()
  const [tab, setTab] = useState("profile")
  const [form, setForm] = useState({
    name: session?.name || "",
    email: session?.email || "",
  })
  const [preferences, setPreferences] = useState(loadPreferences)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    if (fetchUsers) fetchUsers()
    if (fetchActivity) fetchActivity()
  }, [])

  useEffect(() => {
    if (session) {
      setForm({
        name: session.name || "",
        email: session.email || "",
      })
    }
  }, [session])

  function showMessage(type, text) {
    setMessage({ type, text })
  }

  function saveProfile(event) {
    event.preventDefault()
    if (form.name.trim().length < 2)
      return showMessage("error", "Enter at least two characters for the name.")
    if (!EMAIL_PATTERN.test(form.email.trim()))
      return showMessage(
        "error",
        "Enter an email address containing @ and a dot.",
      )
    if (
      users.some(
        (user) =>
          user.id !== session.id &&
          user.email.toLowerCase() === form.email.trim().toLowerCase(),
      )
    )
      return showMessage("error", "Another profile uses this email address.")
    updateSession({ name: form.name.trim(), email: form.email.trim() })
    showMessage("success", "Profile saved.")
  }

  function savePreferences() {
    localStorage.setItem("qvx_preferences", JSON.stringify(preferences))
    showMessage(
      "success",
      "Reading preferences saved. They apply when the reader opens.",
    )
  }

  function exportData() {
    const data = {
      exportedAt: new Date().toISOString(),
      profile: session,
      preferences,
      currentPlan: plans.find((plan) => plan.name === session?.plan) || null,
      readingActivity: activity.filter(
        (entry) => entry.action === "Opened publication",
      ),
      availablePublicationIds: content
        .filter((item) => item.status === "Published")
        .map((item) => item.id),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement("a")
    anchor.href = url
    anchor.download = "quorvix-account-data.json"
    anchor.click()
    URL.revokeObjectURL(url)
    showMessage("success", "Account data exported.")
  }

  function clearReadingActivity() {
    setActivity((entries) =>
      entries.filter((entry) => entry.action !== "Opened publication"),
    )
    showMessage("success", "Reading activity cleared.")
  }

  const tabs = [
    ["profile", "Profile", "Profile", UserRound],
    ["reading", "Reading", "Reading", BookOpen],
    ["data", "Data controls", "Data", Database],
  ]

  return (
    <PageTransition>
      <main className="min-h-screen bg-navy-900 pb-24 pt-16 text-white">
        <header className="border-b border-navy-700">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
            <p className="text-xs uppercase tracking-[0.2em] text-[#718d83]">
              Account
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl">
              Profile and preferences
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-navy-400">
              Manage the information, reader settings, and browser data tied to
              this profile.
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <nav
            className="flex gap-2 overflow-x-auto rounded-2xl border border-navy-700 bg-navy-800 p-2"
            aria-label="Account settings"
          >
            {tabs.map(([id, label, shortLabel, Icon]) => (
              <button
                type="button"
                key={id}
                onClick={() => {
                  setTab(id)
                  setMessage(null)
                }}
                className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  tab === id
                    ? "bg-[#304b42] text-[#f8fbf9]"
                    : "text-navy-400 hover:bg-white"
                }`}
              >
                <Icon size={15} />
                <span className="sm:hidden">{shortLabel}</span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>

          <AnimatePresence mode="wait">
            {message && (
              <motion.div
                key={message.text}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role={message.type === "error" ? "alert" : "status"}
                className={`mt-5 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                  message.type === "error"
                    ? "border-[#e1c2bb] bg-[#fff6f4] text-[#914d43]"
                    : "border-[#bdd2c8] bg-[#e4efe9] text-[#3f6759]"
                }`}
              >
                <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                {message.text}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.section
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-8"
          >
            {tab === "profile" && (
              <form onSubmit={saveProfile}>
                <div className="flex flex-col gap-5 border-b border-navy-700 pb-7 sm:flex-row sm:items-center">
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#e3ebe7] font-serif text-2xl text-[#4f7165]">
                    {(session?.name || session?.email || "R")
                      .charAt(0)
                      .toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h2 className="break-words font-serif text-2xl">
                      {session?.name}
                    </h2>
                    <p className="mt-1 break-all text-sm text-navy-500">
                      {session?.email}
                    </p>
                  </div>
                </div>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className="text-sm text-navy-300">
                    Full name
                    <input
                      value={form.name}
                      onChange={(event) => {
                        setForm({ ...form, name: event.target.value })
                        setMessage(null)
                      }}
                      className="form-field-dark mt-2"
                    />
                  </label>
                  <label className="text-sm text-navy-300">
                    Email address
                    <input
                      type="email"
                      inputMode="email"
                      value={form.email}
                      onChange={(event) => {
                        setForm({ ...form, email: event.target.value })
                        setMessage(null)
                      }}
                      className="form-field-dark mt-2"
                    />
                  </label>
                </div>
                <div className="mt-7 grid gap-4 rounded-2xl bg-[#f0f3f0] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <span className="text-navy-500">Current plan</span>
                    <p className="mt-1 font-semibold">{session?.plan}</p>
                  </div>
                  <div>
                    <span className="text-navy-500">Profile created</span>
                    <p className="mt-1 font-semibold">{session?.memberSince}</p>
                  </div>
                </div>
                <button className="mt-7 h-11 rounded-xl bg-[#304b42] px-5 font-semibold text-[#f8fbf9]">
                  Save profile
                </button>
              </form>
            )}

            {tab === "reading" && (
              <div>
                <h2 className="font-serif text-2xl">Reading preferences</h2>
                <p className="mt-2 text-sm leading-6 text-navy-400">
                  Saved settings apply when a publication opens in the reader.
                </p>
                <div className="mt-7 grid gap-7 md:grid-cols-3">
                  <fieldset>
                    <legend className="text-sm font-semibold">Theme</legend>
                    <div className="mt-3 space-y-2">
                      {["light", "sepia", "dark"].map((value) => (
                        <label
                          key={value}
                          className="flex items-center gap-3 rounded-xl border border-navy-700 bg-white p-3 text-sm capitalize"
                        >
                          <input
                            type="radio"
                            name="theme"
                            checked={preferences.theme === value}
                            onChange={() =>
                              setPreferences({ ...preferences, theme: value })
                            }
                          />
                          {value}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="text-sm font-semibold">Text size</legend>
                    <div className="mt-3 space-y-2">
                      {[16, 18, 20].map((value) => (
                        <label
                          key={value}
                          className="flex items-center gap-3 rounded-xl border border-navy-700 bg-white p-3 text-sm"
                        >
                          <input
                            type="radio"
                            name="fontSize"
                            checked={preferences.fontSize === value}
                            onChange={() =>
                              setPreferences({
                                ...preferences,
                                fontSize: value,
                              })
                            }
                          />
                          {value}px
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="text-sm font-semibold">
                      Type style
                    </legend>
                    <div className="mt-3 space-y-2">
                      {[
                        ["serif", "Serif"],
                        ["sans", "Sans serif"],
                      ].map(([value, label]) => (
                        <label
                          key={value}
                          className="flex items-center gap-3 rounded-xl border border-navy-700 bg-white p-3 text-sm"
                        >
                          <input
                            type="radio"
                            name="fontFamily"
                            checked={preferences.fontFamily === value}
                            onChange={() =>
                              setPreferences({
                                ...preferences,
                                fontFamily: value,
                              })
                            }
                          />
                          {label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
                <button
                  type="button"
                  onClick={savePreferences}
                  className="mt-8 h-11 rounded-xl bg-[#304b42] px-5 font-semibold text-[#f8fbf9]"
                >
                  Save preferences
                </button>
              </div>
            )}

            {tab === "data" && (
              <div>
                <h2 className="font-serif text-2xl">Data controls</h2>
                <p className="mt-2 text-sm leading-6 text-navy-400">
                  Export profile data or remove reading activity stored in this
                  browser.
                </p>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <article className="rounded-2xl border border-navy-700 bg-white p-5">
                    <Download size={18} className="text-[#55776b]" />
                    <h3 className="mt-5 font-semibold">Export account data</h3>
                    <p className="mt-2 text-sm leading-6 text-navy-500">
                      Download profile, preferences, plan, and reading activity
                      as JSON.
                    </p>
                    <button
                      type="button"
                      onClick={exportData}
                      className="mt-5 h-10 rounded-xl border border-navy-700 px-4 text-sm font-semibold"
                    >
                      Download JSON
                    </button>
                  </article>
                  <article className="rounded-2xl border border-navy-700 bg-white p-5">
                    <Eraser size={18} className="text-[#8c625a]" />
                    <h3 className="mt-5 font-semibold">
                      Clear reading activity
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-navy-500">
                      Remove opened-publication records. Content and profile
                      data remain.
                    </p>
                    <button
                      type="button"
                      onClick={clearReadingActivity}
                      className="mt-5 h-10 rounded-xl border border-[#d6bbb4] px-4 text-sm font-semibold text-[#8c4f45]"
                    >
                      Clear activity
                    </button>
                  </article>
                </div>
                <p className="mt-6 text-xs leading-6 text-navy-500">
                  To remove every Quorvix record from this browser, clear site
                  data in your browser settings.
                </p>
              </div>
            )}
          </motion.section>
        </div>
      </main>
    </PageTransition>
  )
}
