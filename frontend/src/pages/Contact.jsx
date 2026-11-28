import { CheckCircle2, Mail } from "lucide-react"
import { useState } from "react"
import { Link } from "react-router-dom"
import Footer from "../components/Footer"
import PageTransition from "../components/PageTransition"
import { usePlatform } from "../lib/PlatformContext"
import { R } from "../lib/routes"

export default function Contact() {
  const { log } = usePlatform()
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "Account support",
    message: "",
  })
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setError("")
  }

  async function submit(event) {
    event.preventDefault()
    if (form.message.trim().length < 10)
      return setError("Add more detail to your message.")
    
    setLoading(true)
    const current = JSON.parse(localStorage.getItem("qvx_messages") || "[]")
    localStorage.setItem(
      "qvx_messages",
      JSON.stringify([
        {
          ...form,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        },
        ...current,
      ]),
    )
    if (log) {
      await log(`Contact message submitted: ${form.topic}`, `${form.name} (${form.email})`)
    }
    setLoading(false)
    setSent(true)
  }
  return (
    <PageTransition>
      <main className="min-h-screen bg-[#f3efe7] pt-16 text-[#12213a]">
        <section className="border-b border-[#d6cec1] px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7b6542]">
              Contact
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl">
              Send a message
            </h1>
            <p className="mt-5 max-w-xl text-[#5f6570]">
              Use this form for account, access, and institutional questions.
              You can also check the{" "}
              <Link to={R.help} className="underline">
                help page
              </Link>
              .
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_300px]">
          {sent ? (
            <div role="status" className="border-t-2 border-[#12213a] py-10">
              <CheckCircle2 size={28} className="text-emerald-700" />
              <h2 className="mt-5 font-serif text-3xl">Message saved</h2>
              <p className="mt-3 text-sm text-[#5f6570]">
                Your message is stored in this browser. Email support if you
                need to send it to the Quorvix team.
              </p>
              <a
                href="mailto:support@quorvix.com"
                className="mt-6 inline-flex items-center gap-2 font-semibold underline"
              >
                <Mail size={16} />
                Email support
              </a>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm">
                  Full name
                  <input
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    className="form-field-light mt-2"
                    required
                  />
                </label>
                <label className="text-sm">
                  Email address
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    className="form-field-light mt-2"
                    required
                  />
                </label>
              </div>
              <label className="block text-sm">
                Topic
                <select
                  value={form.topic}
                  onChange={(event) => update("topic", event.target.value)}
                  className="form-field-light mt-2"
                >
                  <option>Account support</option>
                  <option>Accessibility</option>
                  <option>Institutional access</option>
                  <option>Publishing</option>
                </select>
              </label>
              <label className="block text-sm">
                Message
                <textarea
                  value={form.message}
                  onChange={(event) => update("message", event.target.value)}
                  rows={8}
                  className="mt-2 w-full border border-[#b8b1a5] bg-white/70 p-3 outline-none focus:border-[#12213a]"
                  required
                />
              </label>
              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}
              <button className="h-12 bg-navy-900 px-6 font-semibold text-white">
                Save message
              </button>
            </form>
          )}
          <aside className="border-t border-[#cfc7b8] pt-6">
            <p className="text-xs uppercase tracking-wider text-[#7b6542]">
              Support email
            </p>
            <a
              href="mailto:support@quorvix.com"
              className="mt-3 block break-all font-semibold underline"
            >
              support@quorvix.com
            </a>
            <p className="mt-8 text-xs leading-5 text-[#6b7280]">
              A public support phone number has not been provided, so the site
              does not display an invented number.
            </p>
          </aside>
        </section>
      </main>
      <Footer />
    </PageTransition>
  )
}
