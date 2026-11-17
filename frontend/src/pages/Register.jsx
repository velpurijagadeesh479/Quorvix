import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Logo from "../components/Logo"
import PageTransition from "../components/PageTransition"
import { useAuth } from "../lib/AuthContext"
import { R } from "../lib/routes"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const [form, setForm] = useState({ name: "", email: "", password: "", terms: false })

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setError("")
  }

  async function submit(event) {
    event.preventDefault()
    if (form.name.trim().length < 2) return setError("Enter your full name.")
    if (!EMAIL_PATTERN.test(form.email.trim()))
      return setError("Enter an email address containing @ and a dot.")
    if (form.password.length < 6)
      return setError("Enter a password with at least 6 characters.")
    if (!form.terms) return setError("Accept the terms to create a profile.")
    const result = await register(form.name.trim(), form.email.trim(), form.password)
    if (result.error === "exists")
      return setError("A profile already uses this email address.")
    // Direct user to Login page to sign in after registration
    navigate(`${R.login}?registered=true&email=${encodeURIComponent(form.email.trim())}`)
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#f4f1ea] text-[#23352f]">
        <header className="border-b border-[#d8ddd7]">
          <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-6">
              <Link
                to={R.home}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#556962] hover:text-[#23352f] transition-colors"
              >
                <ArrowLeft size={16} /> Back to Home
              </Link>
              <span className="hidden sm:inline text-[#c5cec9]">|</span>
              <Link to={R.home} aria-label="Quorvix home" className="hidden sm:block">
                <Logo color="#263a34" height={24} />
              </Link>
            </div>
            <p className="hidden text-sm text-[#6d7d77] sm:block">
              Already have a profile?{" "}
              <Link
                to={R.login}
                className="font-semibold text-[#304b42] underline underline-offset-4"
              >
                Continue with email
              </Link>
            </p>
          </div>
        </header>

        <div className="mx-auto grid max-w-[1380px] lg:min-h-[calc(100vh-5rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(460px,1.1fr)]">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between border-b border-[#d8ddd7] px-5 py-12 sm:px-8 sm:py-16 lg:border-b-0 lg:border-r lg:px-12 lg:py-20 xl:px-16"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#71877f]">
                Reader profile
              </p>
              <h1 className="mt-6 max-w-2xl font-serif text-5xl leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
                Keep your reading in one place.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-[#64756f]">
                Add a name and valid email format to create a browser profile.
                No password, payment detail, or preset credential is required.
              </p>
            </div>

            <div className="mt-20 hidden border-t border-[#cfd7d2] pt-7 lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#81908b]">
                After you continue
              </p>
              <ol className="mt-5 grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {[
                  ["01", "Open the reader dashboard"],
                  ["02", "Choose a saved plan"],
                  ["03", "Set reading preferences"],
                ].map(([number, text]) => (
                  <li key={number}>
                    <span className="font-mono text-xs text-[#8d9a95]">
                      {number}
                    </span>
                    <p className="mt-2 text-sm leading-6 text-[#4e625b]">
                      {text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.08,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex items-center px-5 py-14 sm:px-8 sm:py-20 lg:px-16 lg:py-24 xl:px-24"
          >
            <div className="mx-auto w-full max-w-2xl">
              <p className="font-serif text-4xl">Create your profile</p>
              <p className="mt-3 text-sm leading-6 text-[#71817b]">
                Both fields are used only for this browser profile.
              </p>

              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="mt-6 border-l-2 border-[#a95d50] pl-4 text-sm leading-6 text-[#914d43]"
                >
                  {error}
                </motion.p>
              )}

              <form onSubmit={submit} className="mt-12" noValidate>
                <EditorialField label="Full name" id="profile-name">
                  <input
                    id="profile-name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    className="h-13 w-full border-0 border-b border-[#aeb9b3] bg-transparent px-0 text-lg text-[#263a34] outline-none transition-colors focus:border-[#42685b]"
                  />
                </EditorialField>

                <EditorialField label="Email address" id="profile-email">
                  <input
                    id="profile-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    className="h-13 w-full border-0 border-b border-[#aeb9b3] bg-transparent px-0 text-lg text-[#263a34] outline-none transition-colors focus:border-[#42685b]"
                  />
                </EditorialField>

                <EditorialField label="Password (min. 6 characters)" id="profile-password">
                  <input
                    id="profile-password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Create a password"
                    value={form.password}
                    onChange={(event) => update("password", event.target.value)}
                    className="h-13 w-full border-0 border-b border-[#aeb9b3] bg-transparent px-0 text-lg text-[#263a34] outline-none transition-colors focus:border-[#42685b]"
                  />
                </EditorialField>

                <label className="mt-8 flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#5f706a]">
                  <span className="relative mt-0.5 flex size-5 shrink-0 items-center justify-center border border-[#9eaba5] bg-white">
                    <input
                      type="checkbox"
                      checked={form.terms}
                      onChange={(event) =>
                        update("terms", event.target.checked)
                      }
                      className="peer absolute inset-0 cursor-pointer opacity-0"
                    />
                    <Check
                      size={13}
                      className="opacity-0 text-[#365d50] peer-checked:opacity-100"
                    />
                  </span>
                  <span>
                    I accept the{" "}
                    <Link
                      to={R.terms}
                      className="text-[#304b42] underline underline-offset-4"
                    >
                      terms
                    </Link>{" "}
                    and{" "}
                    <Link
                      to={R.privacy}
                      className="text-[#304b42] underline underline-offset-4"
                    >
                      privacy notice
                    </Link>
                    .
                  </span>
                </label>

                <motion.button
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  className="mt-9 flex h-13 w-full items-center justify-between bg-[#304b42] px-5 font-semibold text-[#f8fbf9]"
                >
                  Create profile <ArrowRight size={17} />
                </motion.button>
              </form>

              <p className="mt-7 text-sm text-[#71817b] sm:hidden">
                Already have a profile?{" "}
                <Link
                  to={R.login}
                  className="font-semibold text-[#304b42] underline"
                >
                  Continue with email
                </Link>
              </p>
              <div className="mt-12 grid gap-x-8 border-t border-[#c8d2cc] sm:grid-cols-2">
                {[
                  "No stored password",
                  "No preset login details",
                  "Email format check",
                  "Exportable account data",
                ].map((item) => (
                  <p
                    key={item}
                    className="border-b border-[#d5dcd7] py-4 text-sm text-[#5a6e67]"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </motion.section>
        </div>
      </main>
    </PageTransition>
  )
}

function EditorialField({ label, id, children }) {
  return (
    <div className="mb-8">
      <label
        htmlFor={id}
        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#6f7f79]"
      >
        {label}
      </label>
      {children}
    </div>
  )
}
