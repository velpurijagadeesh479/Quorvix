import { CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"
import AdminShell from "../components/AdminShell"

function readSettings() {
  try {
    return (
      JSON.parse(localStorage.getItem("qvx_settings")) || {
        platformName: "Quorvix",
        supportEmail: "support@quorvix.com",
        maintenance: false,
      }
    )
  } catch {
    return {
      platformName: "Quorvix",
      supportEmail: "support@quorvix.com",
      maintenance: false,
    }
  }
}

export default function AdminSettings() {
  const [settings, setSettings] = useState(readSettings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch("http://localhost:8080/api/usage/settings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setSettings({
            platformName: data.platformName || "Quorvix",
            supportEmail: data.supportEmail || "support@quorvix.com",
            maintenance: Boolean(data.maintenance),
          })
        }
      })
      .catch(() => {})
  }, [])

  async function submit(event) {
    event.preventDefault()
    localStorage.setItem("qvx_settings", JSON.stringify(settings))
    try {
      await fetch("http://localhost:8080/api/usage/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      })
    } catch {}
    setSaved(true)
  }
  return (
    <AdminShell title="Settings">
      <form
        onSubmit={submit}
        className="max-w-2xl border border-navy-700 bg-navy-800 p-5 sm:p-7"
      >
        <h2 className="font-serif text-2xl">Platform settings</h2>
        <div className="mt-6 space-y-5">
          <label className="block text-sm text-navy-300">
            Platform name
            <input
              value={settings.platformName}
              onChange={(event) => {
                setSettings({ ...settings, platformName: event.target.value })
                setSaved(false)
              }}
              className="form-field-dark mt-1"
              required
            />
          </label>
          <label className="block text-sm text-navy-300">
            Support email
            <input
              type="email"
              value={settings.supportEmail}
              onChange={(event) => {
                setSettings({ ...settings, supportEmail: event.target.value })
                setSaved(false)
              }}
              className="form-field-dark mt-1"
              required
            />
          </label>
          <label className="flex items-center gap-3 text-sm text-navy-300">
            <input
              type="checkbox"
              checked={settings.maintenance}
              onChange={(event) => {
                setSettings({ ...settings, maintenance: event.target.checked })
                setSaved(false)
              }}
            />
            Enable maintenance notice
          </label>
        </div>
        <button className="mt-7 h-11 bg-amber-500 px-5 font-semibold text-navy-950">
          Save settings
        </button>
        {saved && (
          <p
            role="status"
            className="mt-4 flex items-center gap-2 text-sm text-emerald-400"
          >
            <CheckCircle2 size={15} />
            Settings saved.
          </p>
        )}
      </form>
    </AdminShell>
  )
}
