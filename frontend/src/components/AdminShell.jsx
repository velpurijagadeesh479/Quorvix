import { useState } from "react"
import { NavLink, Link, useNavigate } from "react-router-dom"
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CreditCard,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react"
import { useAuth } from "../lib/AuthContext"
import { R } from "../lib/routes"
import Logo from "./Logo"

const NAV = [
  ["Dashboard", LayoutDashboard, R.admin.dashboard],
  ["Users", Users, R.admin.users],
  ["Content", BookOpen, R.admin.content],
  ["Subscriptions", CreditCard, R.admin.subscriptions],
  ["Logs", FileText, R.admin.logs],
  ["Settings", Settings, R.admin.settings],
]

export default function AdminShell({ children, title }) {
  const { session, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  function signOut() {
    logout()
    navigate(R.login)
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-navy-900 text-white">
      <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between border-b border-navy-800 bg-navy-950 px-4 lg:hidden">
        <Link to={R.admin.dashboard} aria-label="Admin dashboard">
          <Logo height={20} />
        </Link>
        <button
          onClick={() => setOpen((value) => !value)}
          className="p-2 text-navy-300"
          aria-label={open ? "Close admin menu" : "Open admin menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      {open && (
        <button
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setOpen(false)}
          aria-label="Close admin menu"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[240px] max-w-[82vw] flex-col border-r border-navy-800 bg-navy-950 transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Link
          to={R.home}
          className="border-b border-navy-800 p-5"
          aria-label="Quorvix home"
        >
          <Logo height={22} />
          <span className="mt-2 block text-[10px] uppercase tracking-[0.2em] text-navy-500">
            Administration
          </span>
        </Link>
        <nav className="flex-1 overflow-y-auto py-3">
          {NAV.map(([label, Icon, to]) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 border-l-2 px-5 py-3 text-sm ${
                  isActive
                    ? "border-amber-500 bg-navy-800 text-white"
                    : "border-transparent text-navy-400 hover:text-white"
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-navy-800 p-5">
          <p className="truncate text-sm">{session?.name}</p>
          <p className="truncate text-xs text-navy-500">{session?.email}</p>
          <button
            onClick={signOut}
            className="mt-4 flex items-center gap-2 text-xs text-navy-400 hover:text-red-400"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>
      <div className="min-w-0 pt-16 lg:ml-[240px] lg:pt-0">
        <header className="hidden h-16 items-center border-b border-navy-800 bg-navy-950 px-6 lg:flex">
          <h1 className="text-sm font-semibold">{title}</h1>
        </header>
        <main className="min-w-0 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  )
}
