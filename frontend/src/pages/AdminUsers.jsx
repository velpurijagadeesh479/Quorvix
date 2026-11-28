import { CheckCircle2, Edit2, Plus, Search, Shield, ShieldOff, Trash2, X } from "lucide-react"
import { useEffect, useState } from "react"
import AdminShell from "../components/AdminShell"
import { useAuth } from "../lib/AuthContext"
import { usePlatform } from "../lib/PlatformContext"

const EMPTY_USER = {
  name: "",
  email: "",
  password: "",
  role: "User",
  plan: "Reader",
  status: "Active",
  isAdmin: false,
}

export default function AdminUsers() {
  const { users, createUser, updateUser, deleteUser, fetchUsers, session } = useAuth()
  const { log } = usePlatform()
  const [query, setQuery] = useState("")
  const [notice, setNotice] = useState("")
  const [editingUser, setEditingUser] = useState(null)
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    if (fetchUsers) fetchUsers()
  }, [])

  const results = users.filter((user) =>
    `${user.name || ""} ${user.email || ""}`.toLowerCase().includes(query.toLowerCase()),
  )

  async function handleSave(formData) {
    if (formData.id) {
      setNotice(`Updating account for ${formData.email}...`)
      try {
        await updateUser(formData.id, formData)
        setEditingUser(null)
        setIsCreating(false)
        await fetchUsers()
        log("Updated account profile", formData.email)
        setNotice(`Updated account for ${formData.email}.`)
      } catch (err) {
        alert("Failed to update user in database: " + (err.message || err))
      }
    } else {
      setNotice(`Creating account for ${formData.email}...`)
      try {
        await createUser({
          ...formData,
          isAdmin: formData.role === "Admin",
        })
        setEditingUser(null)
        setIsCreating(false)
        await fetchUsers()
        log("Created user account", formData.email)
        setNotice(`Created account for ${formData.email}.`)
      } catch (err) {
        alert("Failed to create user in database: " + (err.message || err))
      }
    }
  }

  async function handleDelete(user) {
    if (session && String(user.id) === String(session.id)) {
      alert("You cannot delete your own active administrator profile.")
      return
    }
    if (!window.confirm(`Are you sure you want to delete profile for "${user.name || user.email}"?`)) {
      return
    }
    setNotice(`Deleting account ${user.email}...`)
    try {
      await deleteUser(user.id)
      await fetchUsers()
      log("Deleted account", user.email)
      setNotice(`Deleted account ${user.email}.`)
    } catch (err) {
      alert("Failed to delete user in database: " + (err.message || err))
    }
  }

  async function toggleRole(user) {
    const nextIsAdmin = !user.isAdmin
    const nextRole = nextIsAdmin ? "Admin" : "User"
    try {
      await updateUser(user.id, {
        isAdmin: nextIsAdmin,
        role: nextRole,
      })
      await fetchUsers()
      log("Changed account role", user.email)
      setNotice(`Role updated for ${user.email}.`)
    } catch (err) {
      alert("Failed to change user role: " + (err.message || err))
    }
  }

  async function toggleStatus(user) {
    const nextStatus = user.status === "Suspended" ? "Active" : "Suspended"
    try {
      await updateUser(user.id, {
        status: nextStatus,
      })
      await fetchUsers()
      log("Changed account status", user.email)
      setNotice(`Status updated to ${nextStatus} for ${user.email}.`)
    } catch (err) {
      alert("Failed to change user status: " + (err.message || err))
    }
  }

  return (
    <AdminShell title="Users">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block max-w-xl flex-1">
          <span className="sr-only">Search accounts</span>
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-500"
          />
          <input
            placeholder="Search by name or email..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="form-field-dark pl-10"
          />
        </label>
        <button
          onClick={() => {
            setEditingUser({ ...EMPTY_USER })
            setIsCreating(true)
          }}
          className="flex h-11 items-center justify-center gap-2 bg-amber-500 px-5 font-semibold text-navy-950"
        >
          <Plus size={16} /> Add user
        </button>
      </div>

      {notice && (
        <p
          role="status"
          className="mt-4 flex items-center gap-2 text-sm text-emerald-400"
        >
          <CheckCircle2 size={15} />
          {notice}
        </p>
      )}

      <div className="mt-8 divide-y divide-navy-700 border border-navy-700">
        {results.map((user) => (
          <article
            key={user.id}
            className="grid gap-4 p-4 lg:grid-cols-[1fr_auto] lg:items-center"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <p className="break-words font-medium">{user.name || "Unnamed user"}</p>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    user.role === "Admin"
                      ? "bg-amber-400/20 text-amber-300"
                      : "bg-navy-700 text-navy-300"
                  }`}
                >
                  {user.role}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    user.status === "Active"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  {user.status}
                </span>
              </div>

              <a
                href={`mailto:${user.email}`}
                className="mt-1 inline-block break-all text-sm text-navy-400 hover:text-white"
              >
                {user.email}
              </a>

              <div className="mt-2 flex flex-wrap gap-4 text-xs text-navy-400">
                <span>
                  <strong>Plan:</strong> {user.plan || "Reader"}
                </span>
                <span>
                  <strong>Member since:</strong> {user.memberSince || "November 2026"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  setEditingUser({ ...user })
                  setIsCreating(false)
                }}
                className="flex items-center gap-1.5 border border-navy-600 px-3 py-1.5 text-xs text-navy-200 hover:border-amber-400 hover:text-white"
              >
                <Edit2 size={13} /> Edit
              </button>

              <button
                disabled={user.id === session?.id}
                onClick={() => toggleRole(user)}
                className="flex items-center gap-1.5 border border-navy-600 px-3 py-1.5 text-xs text-navy-300 hover:text-white disabled:opacity-30"
              >
                <Shield size={13} />
                {user.isAdmin ? "Demote" : "Make admin"}
              </button>

              <button
                disabled={user.id === session?.id}
                onClick={() => toggleStatus(user)}
                className="flex items-center gap-1.5 border border-navy-600 px-3 py-1.5 text-xs text-navy-300 hover:text-white disabled:opacity-30"
              >
                <ShieldOff size={13} />
                {user.status === "Suspended" ? "Activate" : "Suspend"}
              </button>

              <button
                disabled={user.id === session?.id}
                onClick={() => handleDelete(user)}
                className="flex items-center gap-1.5 border border-rose-900/60 px-3 py-1.5 text-xs text-rose-400 hover:border-rose-700 hover:text-rose-300 disabled:opacity-30"
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </article>
        ))}

        {!results.length && (
          <p className="p-10 text-center text-sm text-navy-500">
            No accounts match this search query.
          </p>
        )}
      </div>

      {editingUser && (
        <UserEditorModal
          user={editingUser}
          isCreating={isCreating}
          onClose={() => {
            setEditingUser(null)
            setIsCreating(false)
          }}
          onSave={handleSave}
        />
      )}
    </AdminShell>
  )
}

function UserEditorModal({ user, isCreating, onClose, onSave }) {
  const [form, setForm] = useState({
    ...user,
    name: user.name || "",
    email: user.email || "",
    password: user.password || "",
    role: user.role || "User",
    plan: user.plan || "Reader",
    status: user.status || "Active",
  })

  function submit(event) {
    event.preventDefault()
    onSave({
      ...form,
      isAdmin: form.role === "Admin",
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg border border-navy-700 bg-navy-800 p-6 text-white sm:p-7">
        <div className="flex items-center justify-between border-b border-navy-700 pb-4">
          <h2 className="font-serif text-2xl">
            {isCreating ? "Add new user profile" : "Edit user profile"}
          </h2>
          <button onClick={onClose} aria-label="Close" className="text-navy-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-navy-300">
              Full Name
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="form-field-dark mt-1"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-navy-300">
              Email Address
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="form-field-dark mt-1"
            />
          </div>

          {isCreating && (
            <div>
              <label className="block text-xs uppercase tracking-wider text-navy-300">
                Initial Password
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Assign password (min 6 characters)"
                className="form-field-dark mt-1"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-navy-300">
                Role
              </label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="form-field-dark mt-1"
              >
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-navy-300">
                Plan
              </label>
              <select
                value={form.plan}
                onChange={(e) => setForm({ ...form, plan: e.target.value })}
                className="form-field-dark mt-1"
              >
                <option value="Reader">Reader</option>
                <option value="Scholar">Scholar</option>
                <option value="Institution">Institution</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-navy-300">
              Account Status
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="form-field-dark mt-1"
            >
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-navy-700 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="border border-navy-600 px-4 py-2 text-sm text-navy-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-amber-500 px-5 py-2 font-semibold text-navy-950 hover:bg-amber-400"
            >
              {isCreating ? "Create account" : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
