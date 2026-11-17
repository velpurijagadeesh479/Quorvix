import { Component, lazy, Suspense } from "react"
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom"
import { AnimatePresence, MotionConfig } from "framer-motion"
import Navbar from "./components/Navbar"
import UserShell from "./components/UserShell"
import { AuthProvider, useAuth } from "./lib/AuthContext"
import { PlatformProvider } from "./lib/PlatformContext"
import PageMeta from "./components/PageMeta"

// Public pages
import Home from "./pages/Home"
import Browse from "./pages/Browse"
import ContentDetail from "./pages/ContentDetail"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Help from "./pages/Help"
import Privacy from "./pages/Privacy"
import Terms from "./pages/Terms"
import Pricing from "./pages/Pricing"
import Error403 from "./pages/Error403"
import Error404 from "./pages/Error404"
import Error500 from "./pages/Error500"

// Auth pages
import Login from "./pages/Login"
import Register from "./pages/Register"

// User portal
import Dashboard from "./pages/Dashboard"
import Subscription from "./pages/Subscription"
import AccountSettings from "./pages/AccountSettings"
import ReaderView from "./pages/ReaderView"

// Admin portal
import AdminDashboard from "./pages/AdminDashboard"
import AdminUsers from "./pages/AdminUsers"
import AdminContent from "./pages/AdminContent"
import AdminSubscriptions from "./pages/AdminSubscriptions"
import AdminLogs from "./pages/AdminLogs"
import AdminSettings from "./pages/AdminSettings"

const AUTH_SEGMENTS = ["/Quorvix/login", "/Quorvix/register"]
const ADMIN_SEGMENT = "/Quorvix/admin"
const READER_SEGMENT = "/reader"
const USER_SEGMENT = "/Quorvix/user"

function UserRoute({ children }) {
  const { session } = useAuth()
  if (!session) return <Navigate to="/Quorvix/login" replace />
  if (session.isAdmin) return <Navigate to="/Quorvix/admin/dashboard" replace />
  return <UserShell>{children}</UserShell>
}

function ReaderRoute({ children }) {
  const { session } = useAuth()
  if (!session) return <Navigate to="/Quorvix/login" replace />
  if (session.isAdmin) return <Navigate to="/Quorvix/admin/dashboard" replace />
  return children
}

function AdminRoute({ children }) {
  const { session } = useAuth()
  if (!session) return <Navigate to="/Quorvix/admin/login" replace />
  if (!session.isAdmin) return <Navigate to="/Quorvix/403" replace />
  return children
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  render() {
    if (this.state.hasError)
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "sans-serif",
            background: "#0a192f",
            padding: 32,
            color: "#d0e4f8",
          }}
        >
          <div style={{ maxWidth: 480, textAlign: "center" }}>
            <div
              style={{
                fontSize: 80,
                lineHeight: 1,
                color: "#1e3a5f",
                fontFamily: "Georgia,serif",
                fontWeight: "bold",
              }}
            >
              500
            </div>
            <h2 style={{ fontSize: 22, color: "#d0e4f8", marginTop: 16 }}>
              Something went wrong
            </h2>
            <p style={{ color: "#5a7a9a", fontSize: 14, marginTop: 8 }}>
              {String(this.state.error)}
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop: 24,
                padding: "10px 24px",
                background: "#1d3461",
                color: "#fff",
                border: "none",
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              Reload page
            </button>
          </div>
        </div>
      )
    return this.props.children
  }
}

function AppShell() {
  const location = useLocation()
  const { session } = useAuth()

  const isAuth = AUTH_SEGMENTS.some((p) => location.pathname.startsWith(p))
  const isAdmin = location.pathname.startsWith(ADMIN_SEGMENT)
  const isReader = location.pathname.includes(READER_SEGMENT)
  const isUser = location.pathname.startsWith(USER_SEGMENT)
  const showNav = !isAuth && !isAdmin && !isReader && !isUser
  const signedInPath = session?.isAdmin
    ? "/Quorvix/admin/dashboard"
    : "/Quorvix/user/dashboard"

  return (
    <>
      <PageMeta />
      {showNav && <Navbar user={session} />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Root redirect */}
          <Route
            path="/"
            element={
              <Navigate to={session ? signedInPath : "/Quorvix/home"} replace />
            }
          />
          <Route
            path="/Quorvix"
            element={
              <Navigate to={session ? signedInPath : "/Quorvix/home"} replace />
            }
          />

          {/* Public / Landing */}
          <Route
            path="/Quorvix/home"
            element={
              session ? <Navigate to={signedInPath} replace /> : <Home />
            }
          />
          <Route
            path="/Quorvix/browse"
            element={
              session ? (
                <Browse />
              ) : (
                <Navigate to="/Quorvix/login" replace />
              )
            }
          />
          <Route path="/Quorvix/pricing" element={<Pricing />} />
          <Route
            path="/Quorvix/content/:id"
            element={
              session ? (
                <ContentDetail />
              ) : (
                <Navigate to="/Quorvix/login" replace />
              )
            }
          />
          <Route path="/Quorvix/about" element={<About />} />
          <Route path="/Quorvix/contact" element={<Contact />} />
          <Route path="/Quorvix/help" element={<Help />} />
          <Route path="/Quorvix/privacy" element={<Privacy />} />
          <Route path="/Quorvix/terms" element={<Terms />} />

          {/* Auth */}
          <Route path="/Quorvix/login" element={<Login />} />
          <Route
            path="/Quorvix/admin/login"
            element={<Login portal="admin" />}
          />
          <Route path="/Quorvix/register" element={<Register />} />

          {/* User portal */}
          <Route
            path="/Quorvix/user/dashboard"
            element={
              <UserRoute>
                <Dashboard />
              </UserRoute>
            }
          />
          <Route
            path="/Quorvix/user/browse"
            element={
              <UserRoute>
                <Browse portal />
              </UserRoute>
            }
          />
          <Route
            path="/Quorvix/user/content/:id"
            element={
              <UserRoute>
                <ContentDetail portal />
              </UserRoute>
            }
          />
          <Route
            path="/Quorvix/user/subscription"
            element={
              <UserRoute>
                <Subscription />
              </UserRoute>
            }
          />
          <Route
            path="/Quorvix/user/account"
            element={
              <UserRoute>
                <AccountSettings />
              </UserRoute>
            }
          />
          <Route
            path="/Quorvix/user/reader/:id"
            element={
              <ReaderRoute>
                <ReaderView />
              </ReaderRoute>
            }
          />

          {/* Admin portal — AdminShell is embedded inside each page component */}
          <Route
            path="/Quorvix/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/Quorvix/admin/users"
            element={
              <AdminRoute>
                <AdminUsers />
              </AdminRoute>
            }
          />
          <Route
            path="/Quorvix/admin/content"
            element={
              <AdminRoute>
                <AdminContent />
              </AdminRoute>
            }
          />
          <Route
            path="/Quorvix/admin/subscriptions"
            element={
              <AdminRoute>
                <AdminSubscriptions />
              </AdminRoute>
            }
          />
          <Route
            path="/Quorvix/admin/logs"
            element={
              <AdminRoute>
                <AdminLogs />
              </AdminRoute>
            }
          />
          <Route
            path="/Quorvix/admin/settings"
            element={
              <AdminRoute>
                <AdminSettings />
              </AdminRoute>
            }
          />

          {/* Errors */}
          <Route path="/Quorvix/403" element={<Error403 />} />
          <Route path="/Quorvix/404" element={<Error404 />} />
          <Route path="/Quorvix/500" element={<Error500 />} />
          <Route path="*" element={<Error404 />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <HashRouter>
          <PlatformProvider>
            <AuthProvider>
              <AppShell />
            </AuthProvider>
          </PlatformProvider>
        </HashRouter>
      </ErrorBoundary>
    </MotionConfig>
  )
}
