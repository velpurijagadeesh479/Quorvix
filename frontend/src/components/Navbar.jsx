import { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Settings,
  LayoutDashboard,
  LogOut,
  Shield,
} from "lucide-react"
import { R } from "../lib/routes"
import { useAuth } from "../lib/AuthContext"
import Logo from "./Logo"

const navLinks = [
  { label: "Home", href: R.home },
  { label: "Pricing", href: R.pricing },
  { label: "About", href: R.about },
]

export default function Navbar({ user = null }) {
  const { logout } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const location = useLocation()
  const navigate = useNavigate()

  const isReader = location.pathname.includes("/reader/")
  const isHome = location.pathname === R.home
  const isDark = isHome && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setProfileOpen(false)
  }, [location])

  if (isReader) return null

  // Dark theme — navy-950 when solid, transparent over hero
  const navBg = isDark
    ? "bg-transparent"
    : scrolled
      ? "bg-navy-950/95 backdrop-blur-md border-b border-navy-800"
      : "bg-navy-950 border-b border-navy-800"

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={R.home} className="flex items-center">
            <Logo color="#263a34" height={22} />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`px-4 py-5 text-sm font-medium transition-colors border-b-2 ${
                  location.pathname === link.href
                    ? "text-white border-amber-400"
                    : "text-navy-300 border-transparent hover:text-white hover:border-navy-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 text-navy-300 hover:text-white hover:bg-navy-800 transition-colors"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {user ? (
              <>
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen((v) => !v)}
                    className="flex items-center gap-2 pl-2 pr-1.5 py-1.5
                               text-navy-300 hover:text-white hover:bg-navy-800 transition-colors"
                  >
                    <div className="w-7 h-7 bg-navy-700 text-white flex items-center justify-center text-xs font-semibold">
                      {user.name?.[0]?.toUpperCase() ?? "U"}
                    </div>
                    <ChevronDown size={14} />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.12 }}
                        className="absolute right-0 top-full mt-1 w-52 bg-navy-800 border border-navy-700 shadow-2xl z-50"
                      >
                        <div className="px-4 py-3 border-b border-navy-700">
                          <p className="text-sm font-semibold text-white">
                            {user.name}
                          </p>
                          <p className="text-xs text-navy-400 truncate">
                            {user.email}
                          </p>
                        </div>
                        {[
                          {
                            label: "Dashboard",
                            icon: LayoutDashboard,
                            href: R.user.dashboard,
                          },
                          {
                            label: "Account Settings",
                            icon: Settings,
                            href: R.user.account,
                          },
                          ...(user.isAdmin
                            ? [
                                {
                                  label: "Admin Panel",
                                  icon: Shield,
                                  href: R.admin.dashboard,
                                },
                              ]
                            : []),
                        ].map((item) => (
                          <Link
                            key={item.label}
                            to={item.href}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-navy-300
                                       hover:bg-navy-700 hover:text-white transition-colors"
                          >
                            <item.icon size={14} className="text-navy-500" />
                            {item.label}
                          </Link>
                        ))}
                        <div className="border-t border-navy-700">
                          <button
                            onClick={() => {
                              logout()
                              navigate(R.login)
                            }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400
                                       hover:bg-navy-700 hover:text-red-300 transition-colors"
                          >
                            <LogOut size={14} />
                            Sign out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to={R.login}
                  className="px-4 py-2 text-sm font-medium text-navy-300 hover:text-white transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to={R.register}
                  className="px-4 py-2 text-sm font-semibold bg-amber-500 text-navy-900 hover:bg-amber-400 transition-colors"
                >
                  Start reading
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 text-navy-300 hover:text-white transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-navy-800"
            >
              <div className="py-3 flex items-center gap-3">
                <Search size={16} className="text-navy-500 flex-shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery) {
                      navigate(
                        `${R.browse}?q=${encodeURIComponent(searchQuery)}`,
                      )
                      setSearchOpen(false)
                    }
                    if (e.key === "Escape") setSearchOpen(false)
                  }}
                  aria-label="Search publications"
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-navy-500 outline-none"
                  style={{ fontFamily: "var(--font-sans)" }}
                />
                <kbd className="hidden sm:inline text-xs text-navy-500 bg-navy-800 px-2 py-1 border border-navy-700">
                  Esc
                </kbd>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-navy-950 border-t border-navy-800"
          >
            <div className="px-4 py-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="block px-2 py-3 text-sm font-medium text-navy-300 border-b border-navy-800
                             hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              {user ? (
                <div className="pt-2 pb-3">
                  <Link
                    to={R.user.dashboard}
                    className="block px-2 py-3 text-sm text-navy-300 border-b border-navy-800 hover:text-white"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to={R.user.account}
                    className="block px-2 py-3 text-sm text-navy-300 border-b border-navy-800 hover:text-white"
                  >
                    Account Settings
                  </Link>
                  {user.isAdmin && (
                    <Link
                      to={R.admin.dashboard}
                      className="block px-2 py-3 text-sm text-amber-400 hover:text-amber-300"
                    >
                      Admin Panel
                    </Link>
                  )}
                </div>
              ) : (
                <div className="pt-3 pb-3 flex gap-3">
                  <Link
                    to={R.login}
                    className="flex-1 text-center py-2.5 text-sm font-medium text-navy-300 border border-navy-700 hover:bg-navy-800 transition-colors"
                  >
                    Sign in
                  </Link>
                  <Link
                    to={R.register}
                    className="flex-1 text-center py-2.5 text-sm font-semibold text-navy-900 bg-amber-500 hover:bg-amber-400 transition-colors"
                  >
                    Start reading
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
