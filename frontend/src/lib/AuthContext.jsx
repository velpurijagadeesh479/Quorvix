import { createContext, useContext, useEffect, useMemo, useState } from "react"

const AuthContext = createContext(null)
const API_BASE = "http://localhost:8080/api/auth"

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => load("qvx_session", null))
  const [token, setToken] = useState(() => localStorage.getItem("qvx_token") || "")
  const [users, setUsersState] = useState(() => load("qvx_users", []))
  const [loading, setLoading] = useState(false)

  // Fetch live users from backend
  const fetchUsers = async () => {
    try {
      const headers = { "Content-Type": "application/json" }
      const currentToken = localStorage.getItem("qvx_token")
      if (currentToken) headers["Authorization"] = `Bearer ${currentToken}`

      const res = await fetch(`${API_BASE}/users`, { headers })
      if (res.ok) {
        const data = await res.json()
        setUsersState(data)
        save("qvx_users", data)
        return data
      }
    } catch (err) {
      console.warn("Backend unavailable, using cached users:", err)
    }
    return users
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const login = async (email, password = "", { isAdmin = false } = {}) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, isAdmin }),
      })

      if (res.ok) {
        const data = await res.json()
        const user = data.user
        const jwt = data.accessToken || ""

        setSession(user)
        setToken(jwt)
        save("qvx_session", user)
        localStorage.setItem("qvx_token", jwt)

        // Non-blocking fetch of users list
        fetchUsers().catch(() => {})
        return { user }
      } else {
        try {
          const errJson = await res.json()
          if (errJson.message) {
            return { error: errJson.message }
          }
        } catch {
          const errText = await res.text()
          if (errText.toLowerCase().includes("suspended")) {
            return { error: "This account is suspended. Contact administrator." }
          }
          if (errText.includes("not found")) {
            return { error: "No account found with this email. Please register first." }
          }
        }
        return { error: "Invalid email or password. Please verify credentials." }
      }
    } catch (networkErr) {
      return { error: "Unable to connect to authentication server. Please try again." }
    } finally {
      setLoading(false)
    }
  }

  const register = async (name, email, password = "") => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      })

      if (res.ok) {
        const data = await res.json()
        const user = data.user
        await fetchUsers()
        return { user, success: true }
      } else {
        const errText = await res.text()
        if (errText.includes("already in use") || errText.includes("exists")) {
          return { error: "exists" }
        }
        return { error: "registration_failed" }
      }
    } catch {
      // Offline fallback
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return { error: "exists" }
      }
      const fallbackUser = {
        id: Date.now(),
        name,
        email,
        plan: "Reader",
        isAdmin: false,
        role: "User",
        status: "Active",
        memberSince: "November 2026",
      }
      const nextUsers = [...users, fallbackUser]
      setUsersState(nextUsers)
      save("qvx_users", nextUsers)
      return { user: fallbackUser, success: true }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setSession(null)
    setToken("")
    save("qvx_session", null)
    localStorage.removeItem("qvx_token")
  }

  // Admin CRUD for users
  const createUser = async (userData) => {
    try {
      const res = await fetch(`${API_BASE}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("qvx_token") || ""}`,
        },
        body: JSON.stringify(userData),
      })
      if (res.ok) {
        const created = await res.json()
        await fetchUsers()
        return created
      }
    } catch (err) {
      console.error("Create user failed:", err)
    }
    const localUser = { ...userData, id: Date.now() }
    const next = [...users, localUser]
    setUsersState(next)
    save("qvx_users", next)
    return localUser
  }

  const updateUser = async (id, updates) => {
    try {
      const res = await fetch(`${API_BASE}/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("qvx_token") || ""}`,
        },
        body: JSON.stringify(updates),
      })
      if (res.ok) {
        const updated = await res.json()
        await fetchUsers()
        if (session && session.id === id) {
          const nextSession = { ...session, ...updated }
          setSession(nextSession)
          save("qvx_session", nextSession)
        }
        return updated
      }
    } catch (err) {
      console.error("Update user failed:", err)
    }
    const next = users.map((u) => (u.id === id ? { ...u, ...updates } : u))
    setUsersState(next)
    save("qvx_users", next)
    if (session && session.id === id) {
      const nextSession = { ...session, ...updates }
      setSession(nextSession)
      save("qvx_session", nextSession)
    }
  }

  const deleteUser = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/users/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("qvx_token") || ""}`,
        },
      })
      if (res.ok) {
        await fetchUsers()
        return true
      }
    } catch (err) {
      console.error("Delete user failed:", err)
    }
    const next = users.filter((u) => u.id !== id)
    setUsersState(next)
    save("qvx_users", next)
    return true
  }

  const setUsers = (next) => {
    setUsersState((current) => {
      const value = typeof next === "function" ? next(current) : next
      save("qvx_users", value)
      return value
    })
  }

  const updateSession = (updates) => {
    const next = { ...session, ...updates }
    setSession(next)
    save("qvx_session", next)
    if (session?.id) {
      updateUser(session.id, updates)
    }
  }

  const value = useMemo(
    () => ({
      session,
      token,
      users,
      loading,
      login,
      register,
      logout,
      fetchUsers,
      createUser,
      updateUser,
      deleteUser,
      setUsers,
      updateSession,
    }),
    [session, token, users, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
