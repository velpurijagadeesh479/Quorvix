import {
  ArrowRight,
  BookOpen,
  CreditCard,
  FileText,
  Settings,
  UserPlus,
  Users,
} from "lucide-react"
import { motion } from "framer-motion"
import { useEffect } from "react"
import { Link } from "react-router-dom"
import AdminShell from "../components/AdminShell"
import { useAuth } from "../lib/AuthContext"
import { usePlatform } from "../lib/PlatformContext"
import { R } from "../lib/routes"

export default function AdminDashboard() {
  const { users, fetchUsers } = useAuth()
  const { content, activity, plans, fetchContent, fetchPlans, fetchActivity } = usePlatform()

  useEffect(() => {
    if (fetchUsers) fetchUsers()
    if (fetchContent) fetchContent()
    if (fetchPlans) fetchPlans()
    if (fetchActivity) fetchActivity()
  }, [])
  const published = content.filter((item) => item.status === "Published")
  const drafts = content.filter((item) => item.status === "Draft")
  const activeUsers = users.filter((user) => user.status !== "Suspended")
  const categories = new Set(
    published.map((item) => item.category).filter(Boolean),
  )

  const metrics = [
    [Users, users.length, "Profiles"],
    [BookOpen, published.length, "Published"],
    [FileText, drafts.length, "Drafts"],
    [CreditCard, plans.length, "Plans"],
  ]
  const actions = [
    ["Add publication", BookOpen, R.admin.content],
    ["Manage profiles", UserPlus, R.admin.users],
    ["Review activity", FileText, R.admin.logs],
    ["Edit plans", CreditCard, R.admin.subscriptions],
    ["Platform settings", Settings, R.admin.settings],
  ]
  const totalContent = content.length || 1

  return (
    <AdminShell title="Dashboard">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map(([Icon, value, label], index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-2xl border border-navy-700 bg-navy-800 p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-wider text-navy-500">
                  {label}
                </p>
                <Icon size={16} className="text-[#66877c]" />
              </div>
              <p className="mt-5 font-mono text-3xl">{value}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <section className="min-w-0 rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#718d83]">
                  Activity
                </p>
                <h2 className="mt-2 font-serif text-2xl">Recent changes</h2>
              </div>
              <Link
                to={R.admin.logs}
                className="flex items-center gap-2 text-sm font-semibold text-[#5c7d72]"
              >
                Full log <ArrowRight size={14} />
              </Link>
            </div>
            {activity.length ? (
              <div className="mt-5 divide-y divide-navy-700">
                {activity.slice(0, 8).map((entry) => (
                  <div
                    key={entry.id}
                    className="grid min-w-0 gap-2 py-3 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-5"
                  >
                    <p className="min-w-0 break-words text-sm">
                      <span className="font-medium">{entry.action}</span>
                      {entry.target ? (
                        <span className="text-navy-500"> · {entry.target}</span>
                      ) : null}
                    </p>
                    <time className="shrink-0 text-xs text-navy-500">
                      {new Date(entry.time).toLocaleString()}
                    </time>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-2xl bg-[#f0f3f0] p-8 text-center">
                <FileText size={20} className="mx-auto text-navy-500" />
                <p className="mt-3 text-sm text-navy-500">
                  No administrator or reading activity is recorded.
                </p>
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-6">
            <p className="text-xs uppercase tracking-wider text-[#718d83]">
              Quick actions
            </p>
            <div className="mt-4 space-y-2">
              {actions.map(([label, Icon, to]) => (
                <Link
                  key={to}
                  to={to}
                  className="flex items-center justify-between gap-4 rounded-xl border border-navy-700 bg-white p-3.5 text-sm font-semibold hover:border-[#a6b7af]"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={15} className="text-[#64857a]" />
                    {label}
                  </span>
                  <ArrowRight size={14} className="text-navy-500" />
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-6">
            <h2 className="font-serif text-xl">Content status</h2>
            <div className="mt-6 space-y-5">
              {[
                ["Published", published.length, "#698e80"],
                ["Draft", drafts.length, "#b38a52"],
              ].map(([label, value, color]) => (
                <div key={label}>
                  <div className="flex justify-between gap-4 text-sm">
                    <span>{label}</span>
                    <span className="font-mono text-navy-500">{value}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e4e9e5]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(value / totalContent) * 100}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-navy-700 pt-5 text-sm">
              <div>
                <p className="text-navy-500">Categories</p>
                <p className="mt-1 font-mono text-xl">{categories.size}</p>
              </div>
              <div>
                <p className="text-navy-500">Total records</p>
                <p className="mt-1 font-mono text-xl">{content.length}</p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-navy-700 bg-navy-800 p-5 sm:p-6">
            <h2 className="font-serif text-xl">Profile status</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#e6eee9] p-5">
                <p className="text-xs uppercase tracking-wider text-[#678278]">
                  Active
                </p>
                <p className="mt-3 font-mono text-3xl">{activeUsers.length}</p>
              </div>
              <div className="rounded-2xl bg-[#f1e9e6] p-5">
                <p className="text-xs uppercase tracking-wider text-[#8a6a62]">
                  Suspended
                </p>
                <p className="mt-3 font-mono text-3xl">
                  {users.length - activeUsers.length}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-navy-500">
              Profile status reflects records stored in this browser.
            </p>
          </section>
        </div>
      </div>
    </AdminShell>
  )
}
