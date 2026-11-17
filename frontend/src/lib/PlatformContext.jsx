import { createContext, useContext, useEffect, useMemo, useState } from "react"

const PlatformContext = createContext(null)
const GATEWAY_BASE = "http://localhost:8080/api"

const DEFAULT_PLANS = [
  {
    id: "reader",
    name: "Reader",
    priceMonthly: 829,
    description: "For personal reading.",
    features: ["Web reader", "Reading history", "Account preferences"],
  },
  {
    id: "scholar",
    name: "Scholar",
    priceMonthly: 2079,
    description: "For independent research.",
    features: [
      "Everything in Reader",
      "Citation notes",
      "Research collections",
    ],
  },
  {
    id: "institution",
    name: "Institution",
    priceMonthly: 7499,
    description: "For teams and libraries.",
    features: ["Team access", "Admin controls", "Usage reports"],
  },
]

function read(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export function PlatformProvider({ children }) {
  const [content, setContentState] = useState(() => read("qvx_content", []))
  const [plans, setPlansState] = useState(() => read("qvx_plans", DEFAULT_PLANS))
  const [activity, setActivityState] = useState(() => read("qvx_activity", []))

  // Fetch live publications from content-service
  const fetchContent = async () => {
    try {
      const res = await fetch(`${GATEWAY_BASE}/content/items`)
      if (res.ok) {
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0) {
          // Normalize string id for frontend routes
          const normalized = data.map((item) => ({ ...item, id: String(item.id) }))
          setContentState(normalized)
          write("qvx_content", normalized)
          return normalized
        }
      }
    } catch (err) {
      console.warn("Backend content-service unavailable, using cached:", err)
    }
    return content
  }

  // Fetch live plans from access-service
  const fetchPlans = async () => {
    try {
      const res = await fetch(`${GATEWAY_BASE}/access/plans`)
      if (res.ok) {
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0) {
          const normalized = data.map((plan) => ({
            ...plan,
            id: plan.slug || String(plan.id),
          }))
          setPlansState(normalized)
          write("qvx_plans", normalized)
          return normalized
        }
      }
    } catch (err) {
      console.warn("Backend access-service unavailable, using cached:", err)
    }
    return plans
  }

  // Fetch live activity from usage-service
  const fetchActivity = async () => {
    try {
      const res = await fetch(`${GATEWAY_BASE}/usage/activity`)
      if (res.ok) {
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0) {
          setActivityState(data)
          write("qvx_activity", data)
          return data
        }
      }
    } catch (err) {
      console.warn("Backend usage-service unavailable, using cached:", err)
    }
    return activity
  }

  useEffect(() => {
    fetchContent()
    fetchPlans()
    fetchActivity()
  }, [])

  function setContent(next) {
    setContentState((current) => {
      const value = typeof next === "function" ? next(current) : next
      write("qvx_content", value)
      return value
    })
  }

  async function createContentItem(item) {
    try {
      const res = await fetch(`${GATEWAY_BASE}/content/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      })
      if (res.ok) {
        await fetchContent()
        return
      }
    } catch (err) {
      console.error("Create publication API error:", err)
    }
    const local = { ...item, id: String(Date.now()), createdAt: new Date().toISOString() }
    setContent((prev) => [...prev, local])
  }

  async function updateContentItem(id, item) {
    try {
      const res = await fetch(`${GATEWAY_BASE}/content/items/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      })
      if (res.ok) {
        await fetchContent()
        return
      }
    } catch (err) {
      console.error("Update publication API error:", err)
    }
    setContent((prev) => prev.map((e) => (String(e.id) === String(id) ? { ...e, ...item } : e)))
  }

  async function deleteContentItem(id) {
    try {
      const res = await fetch(`${GATEWAY_BASE}/content/items/${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        await fetchContent()
        return
      }
    } catch (err) {
      console.error("Delete publication API error:", err)
    }
    setContent((prev) => prev.filter((e) => String(e.id) !== String(id)))
  }

  function setPlans(next) {
    setPlansState((current) => {
      const value = typeof next === "function" ? next(current) : next
      write("qvx_plans", value)
      return value
    })
  }

  async function updatePlanItem(plan) {
    try {
      const planId = plan.slug || plan.id
      const res = await fetch(`${GATEWAY_BASE}/access/plans/${planId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(plan),
      })
      if (res.ok) {
        await fetchPlans()
        return
      }
    } catch (err) {
      console.error("Update plan API error:", err)
    }
    setPlans((current) => current.map((item) => (item.id === plan.id ? plan : item)))
  }

  async function log(action, target = "") {
    const entry = {
      id: crypto.randomUUID(),
      action,
      target,
      time: new Date().toISOString(),
    }
    setActivityState((current) => {
      const value = [entry, ...current].slice(0, 100)
      write("qvx_activity", value)
      return value
    })

    try {
      await fetch(`${GATEWAY_BASE}/usage/activity`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, target, time: entry.time }),
      })
    } catch {}
  }

  function setActivity(next) {
    setActivityState((current) => {
      const value = typeof next === "function" ? next(current) : next
      write("qvx_activity", value)
      return value
    })
  }

  const value = useMemo(
    () => ({
      content,
      setContent,
      createContentItem,
      updateContentItem,
      deleteContentItem,
      fetchContent,
      plans,
      setPlans,
      updatePlanItem,
      fetchPlans,
      activity,
      setActivity,
      fetchActivity,
      log,
    }),
    [content, plans, activity],
  )

  return (
    <PlatformContext.Provider value={value}>
      {children}
    </PlatformContext.Provider>
  )
}

export function usePlatform() {
  return useContext(PlatformContext)
}
