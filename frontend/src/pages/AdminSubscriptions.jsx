import { Check, CheckCircle2, Edit2, X } from "lucide-react"
import { useEffect, useState } from "react"
import AdminShell from "../components/AdminShell"
import { usePlatform } from "../lib/PlatformContext"

export default function AdminSubscriptions() {
  const { plans, updatePlanItem, setPlans, fetchPlans, log } = usePlatform()
  const [editing, setEditing] = useState(null)
  const [notice, setNotice] = useState("")

  useEffect(() => {
    if (fetchPlans) fetchPlans()
  }, [])
  async function save(plan) {
    setEditing(null)
    setNotice("Saving plan...")
    setPlans((current) =>
      current.map((item) => (item.id === plan.id ? plan : item)),
    )
    if (updatePlanItem) {
      await updatePlanItem(plan)
    }
    log("Updated plan", plan.name)
    setNotice("Plan saved successfully.")
  }
  return (
    <AdminShell title="Subscriptions">
      {notice && (
        <p
          role="status"
          className="mb-5 flex items-center gap-2 text-sm text-emerald-400"
        >
          <CheckCircle2 size={15} />
          {notice}
        </p>
      )}
      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className="flex flex-col border border-navy-700 bg-navy-800 p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-serif text-2xl">{plan.name}</h2>
              <button
                onClick={() => setEditing(plan)}
                className="p-2 text-navy-400 hover:text-amber-400"
                aria-label={`Edit ${plan.name}`}
              >
                <Edit2 size={15} />
              </button>
            </div>
            <p className="mt-3 text-sm text-navy-400">{plan.description}</p>
            <p className="mt-7 font-mono text-3xl">
              ₹{plan.priceMonthly.toLocaleString("en-IN")}
              <span className="text-xs text-navy-500"> / month</span>
            </p>
            <ul className="mt-7 space-y-2 border-t border-navy-700 pt-5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm text-navy-300">
                  <Check size={14} className="mt-1 shrink-0 text-amber-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      {editing && (
        <PlanEditor
          plan={editing}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
    </AdminShell>
  )
}

function PlanEditor({ plan, onClose, onSave }) {
  const [form, setForm] = useState({
    ...plan,
    featureText: plan.features.join("\n"),
  })
  function submit(event) {
    event.preventDefault()
    onSave({
      ...form,
      priceMonthly: Number(form.priceMonthly),
      features: form.featureText
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    })
  }
  return (
    <div className="fixed inset-0 z-50 bg-black/70 p-4">
      <div className="mx-auto mt-10 max-w-lg border border-navy-700 bg-navy-800 p-6">
        <div className="flex justify-between">
          <h2 className="font-serif text-2xl">Edit plan</h2>
          <button onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm text-navy-300">
            Name
            <input
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              className="form-field-dark mt-1"
              required
            />
          </label>
          <label className="block text-sm text-navy-300">
            Description
            <input
              value={form.description}
              onChange={(event) =>
                setForm({ ...form, description: event.target.value })
              }
              className="form-field-dark mt-1"
              required
            />
          </label>
          <label className="block text-sm text-navy-300">
            Monthly price
            <input
              type="number"
              min="0"
              value={form.priceMonthly}
              onChange={(event) =>
                setForm({ ...form, priceMonthly: event.target.value })
              }
              className="form-field-dark mt-1"
              required
            />
          </label>
          <label className="block text-sm text-navy-300">
            Features, one per line
            <textarea
              value={form.featureText}
              onChange={(event) =>
                setForm({ ...form, featureText: event.target.value })
              }
              rows={6}
              className="mt-1 w-full border border-navy-700 bg-navy-900 p-3 text-white"
            />
          </label>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-11 border border-navy-600 px-4"
            >
              Cancel
            </button>
            <button className="h-11 bg-amber-500 px-4 font-semibold text-navy-950">
              Save plan
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
