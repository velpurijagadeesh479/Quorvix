import { Link } from "react-router-dom"
import { Mail } from "lucide-react"
import { R } from "../lib/routes"
import Logo from "./Logo"

const links = [
  ["Browse", R.register],
  ["Pricing", R.pricing],
  ["About", R.about],
  ["Help", R.help],
  ["Privacy", R.privacy],
  ["Terms", R.terms],
]

export default function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <Link
              to={R.home}
              className="inline-block"
              aria-label="Quorvix home"
            >
              <Logo height={22} />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-6 text-navy-400">
              Digital publishing, catalog management, and focused reading in one
              platform.
            </p>
            <a
              href="mailto:support@quorvix.com"
              className="mt-5 inline-flex items-center gap-2 text-sm text-navy-300 hover:text-white"
            >
              <Mail size={15} /> support@quorvix.com
            </a>
          </div>
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3"
          >
            {links.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="text-sm text-navy-400 hover:text-white"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-12 border-t border-navy-800 pt-6 text-xs text-navy-500">
          © {new Date().getFullYear()} Quorvix. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
