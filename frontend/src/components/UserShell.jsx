import { useState } from "react"
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom"
import {
  BookOpen,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react"
import Logo from "./Logo"
import { useAuth } from "../lib/AuthContext"
import { R } from "../lib/routes"

const NAV = [
  ["Dashboard", R.user.dashboard, LayoutDashboard],
  ["Browse", R.user.browse, BookOpen],
  ["Subscription", R.user.subscription, CreditCard],
  ["Account", R.user.account, Settings],
]

export default function UserShell({ children }) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  function signOut() {
    logout()
    navigate(R.login)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-navy-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-navy-800 bg-navy-950">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to={R.user.dashboard} aria-label="Quorvix dashboard">
            <Logo height={21} />
          </Link>
          <nav className="hidden h-full items-center md:flex">
            {NAV.map(([label, to, Icon]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => {
                  const active =
                    isActive ||
                    (label === "Browse" &&
                      (location.pathname.startsWith("/Quorvix/user/content/") ||
                        location.pathname.startsWith("/Quorvix/user/reader/")))
                  return `flex h-full items-center gap-2 border-b-2 px-4 text-sm ${
                    active
                      ? "border-amber-500 text-white"
                      : "border-transparent text-navy-400"
                  }`
                }}
              >
                <Icon size={14} />
                {label}
              </NavLink>
            ))}
            <button
              onClick={signOut}
              className="ml-3 p-3 text-navy-400 hover:text-white"
              aria-label="Sign out"
            >
              <LogOut size={16} />
            </button>
          </nav>
          <button
            onClick={() => setOpen((value) => !value)}
            className="p-2 text-navy-300 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-navy-800 px-4 py-3 md:hidden">
            {NAV.map(([label, to, Icon]) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-navy-800 py-3 text-sm text-navy-300"
              >
                <Icon size={15} />
                {label}
              </NavLink>
            ))}
            <button
              onClick={signOut}
              className="flex items-center gap-3 py-3 text-sm text-red-400"
            >
              <LogOut size={15} />
              Sign out
            </button>
          </nav>
        )}
      </header>
      {children}
    </div>
  )
}
