import { ArrowLeft, ArrowRight, CheckCircle2, CircleUserRound, Eye, EyeOff, ShieldCheck } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import Logo from "../components/Logo"
import OrbitCheck from "../components/OrbitCheck"
import PageTransition from "../components/PageTransition"
import { useAuth } from "../lib/AuthContext"
import { R } from "../lib/routes"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login({ portal = "reader" }) {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [email, setEmail] = useState(searchParams.get("email") || "")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [verified, setVerified] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState(
    searchParams.get("registered") === "true"
      ? "Account registered successfully! Please sign in with your email and password."
      : ""
  )
  const [loading, setLoading] = useState(false)
  const isAdmin = portal === "admin"

  async function submit(event) {
    event.preventDefault()
    const cleanEmail = email.trim()
    if (!EMAIL_PATTERN.test(cleanEmail))
      return setError("Enter an email address containing @ and a dot.")
    if (!password)
      return setError("Please enter your password.")
    if (!verified)
      return setError("Complete Orbit Check before continuing.")

    setLoading(true)
    setError("")
    try {
      const result = await login(cleanEmail, password, { isAdmin })
      if (result?.error) {
        setLoading(false)
        return setError(result.error)
      }
      setLoading(false)
      navigate(isAdmin ? R.admin.dashboard : R.user.dashboard)
    } catch (err) {
      setLoading(false)
      setError("An unexpected error occurred during login. Please try again.")
    }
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
            <div className="flex items-center gap-1 border-b border-[#aeb9b3] text-xs">
              <Link
                to={R.login}
                className={`px-3 py-2 font-semibold transition-colors ${
                  !isAdmin
                    ? "border-b-2 border-[#365d50] text-[#304b42]"
                    : "text-[#7a8984]"
                }`}
              >
                Reader
              </Link>
              <Link
                to={R.admin.login}
                className={`px-3 py-2 font-semibold transition-colors ${
                  isAdmin
                    ? "border-b-2 border-[#365d50] text-[#304b42]"
                    : "text-[#7a8984]"
                }`}
              >
                Admin
              </Link>
            </div>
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
                {isAdmin ? "Administration" : "Reader access"}
              </p>
              <h1 className="mt-6 max-w-2xl font-serif text-5xl leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
                {isAdmin
                  ? "Manage the platform with clarity."
                  : "Return to your reading."}
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-[#64756f]">
                Open your workspace and continue where you left off.
              </p>
            </div>
            <div className="mt-12 border-t border-[#cfd7d2] pt-7 lg:mt-20">
              <p className="text-sm leading-7 text-[#60726b]">
                {isAdmin
                  ? "Administrator access opens content, profile, plan, log, and platform settings."
                  : "Reader access opens the library dashboard, plan controls, preferences, and data export."}
              </p>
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
              <div className="flex items-center gap-3">
                {isAdmin ? (
                  <ShieldCheck size={20} className="text-[#56776c]" />
                ) : (
                  <CircleUserRound size={20} className="text-[#56776c]" />
                )}
                <h2 className="font-serif text-3xl">Sign in with JWT Auth</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#71817b]">
                Enter your email address and password to sign in.
              </p>

              <AnimatePresence mode="wait">
                {notice && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 flex items-center gap-3 border-l-2 border-[#365d50] bg-[#e7eee9] p-3 text-sm text-[#2b443b]"
                  >
                    <CheckCircle2 size={18} className="shrink-0 text-[#365d50]" />
                    <span>{notice}</span>
                  </motion.div>
                )}
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mt-6 border-l-2 border-[#a95d50] pl-4 text-sm leading-6 text-[#914d43]"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <form onSubmit={submit} className="mt-8 space-y-6" noValidate>
                <div>
                  <label
                    htmlFor="access-email"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#6f7f79]"
                  >
                    Email address
                  </label>
                  <input
                    id="access-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      setError("")
                    }}
                    className="h-12 w-full border-0 border-b border-[#aeb9b3] bg-transparent px-0 text-lg text-[#263a34] outline-none transition-colors focus:border-[#42685b]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="access-password"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#6f7f79]"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="flex items-center gap-1 text-xs text-[#5d736b] hover:text-[#2d4b41]"
                    >
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <input
                    id="access-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value)
                      setError("")
                    }}
                    className="h-12 w-full border-0 border-b border-[#aeb9b3] bg-transparent px-0 text-lg text-[#263a34] outline-none transition-colors focus:border-[#42685b]"
                  />
                </div>

                <OrbitCheck
                  minimal
                  verified={verified}
                  onVerify={() => setVerified(true)}
                />

                <div className="flex items-center justify-end">
                  <p
                    className={`text-xs font-medium ${
                      verified ? "text-[#477466]" : "text-[#8b9893]"
                    }`}
                  >
                    {verified ? "Orbit Check completed" : "Complete Orbit Check"}
                  </p>
                </div>

                <motion.button
                  whileHover={verified ? { x: 3 } : undefined}
                  whileTap={verified ? { scale: 0.99 } : undefined}
                  disabled={!verified || loading}
                  className="flex h-13 w-full items-center justify-between bg-[#304b42] px-5 font-semibold text-[#f8fbf9] disabled:cursor-not-allowed disabled:bg-[#c5ceca] disabled:text-[#74837e]"
                >
                  {loading ? "Authenticating..." : "Continue to Workspace"}{" "}
                  <ArrowRight size={17} />
                </motion.button>
              </form>

              {!isAdmin && (
                <p className="mt-7 text-sm text-[#71817b]">
                  Want to add your name?{" "}
                  <Link
                    to={R.register}
                    className="font-semibold text-[#304b42] underline underline-offset-4"
                  >
                    Create a profile
                  </Link>
                </p>
              )}
              <div className="mt-12 grid gap-x-8 border-t border-[#c8d2cc] sm:grid-cols-2">
                {[
                  "Secure JWT RS256 token",
                  "Continuous hold confirmation",
                  "Spring Security Protected",
                  isAdmin ? "Admin workspace" : "Reader workspace",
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
