import { ArrowLeft, BookOpen, FileText, Maximize2, Minimize2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../lib/AuthContext"
import { usePlatform } from "../lib/PlatformContext"
import { R } from "../lib/routes"

const GATEWAY_BASE = "http://localhost:8080/api"

export default function ReaderView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { session } = useAuth()
  const { content, log } = usePlatform()
  const containerRef = useRef(null)
  const sessionIdRef = useRef(null)
  const startTimeRef = useRef(Date.now())
  const item = content.find(
    (entry) => String(entry.id) === String(id) && entry.status === "Published",
  )

  const [isFullscreen, setIsFullscreen] = useState(false)

  // Track real reading session in backend usage-service
  useEffect(() => {
    startTimeRef.current = Date.now()
    const startSession = async () => {
      try {
        const userId = session?.id || 1
        const res = await fetch(
          `${GATEWAY_BASE}/usage/sessions/start?userId=${userId}&contentItemId=${id}&deviceType=Desktop&browser=WebBrowser`,
          { method: "POST" }
        )
        if (res.ok) {
          const data = await res.json()
          sessionIdRef.current = data.id
        }
      } catch (err) {
        console.warn("Unable to start reading session tracking:", err)
      }
    }
    startSession()

    return () => {
      // End reading session when exiting reader
      if (sessionIdRef.current) {
        const durationSeconds = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000))
        fetch(`${GATEWAY_BASE}/usage/sessions/${sessionIdRef.current}/end?durationSeconds=${durationSeconds}`, {
          method: "PUT",
        }).catch(() => {})
      }
    }
  }, [id, session?.id])

  // Automatically request browser fullscreen on mount
  useEffect(() => {
    if (item) log("Opened publication PDF reader in fullscreen", item.title)

    const requestFs = async () => {
      try {
        if (!document.fullscreenElement && containerRef.current) {
          if (containerRef.current.requestFullscreen) {
            await containerRef.current.requestFullscreen()
          } else if (containerRef.current.webkitRequestFullscreen) {
            await containerRef.current.webkitRequestFullscreen()
          } else if (containerRef.current.msRequestFullscreen) {
            await containerRef.current.msRequestFullscreen()
          }
          setIsFullscreen(true)
        }
      } catch (err) {
        console.warn("Fullscreen auto-request prevented by browser policy:", err)
      }
    }

    requestFs()

    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }

    document.addEventListener("fullscreenchange", handleFsChange)
    document.addEventListener("webkitfullscreenchange", handleFsChange)
    return () => {
      document.removeEventListener("fullscreenchange", handleFsChange)
      document.removeEventListener("webkitfullscreenchange", handleFsChange)
    }
  }, [id, item])

  // Exit fullscreen and navigate back to details
  const handleBack = async () => {
    try {
      if (document.fullscreenElement) {
        if (document.exitFullscreen) {
          await document.exitFullscreen()
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen()
        } else if (document.msExitFullscreen) {
          await document.msExitFullscreen()
        }
      }
    } catch (err) {
      console.warn("Error exiting fullscreen:", err)
    }
    navigate(R.user.content(id))
  }

  // Manual toggle button
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen()
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen()
        }
      }
    } catch (err) {
      console.warn("Fullscreen toggle error:", err)
    }
  }

  if (!item) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b131e] p-6 text-white">
        <div className="text-center">
          <h1 className="font-serif text-3xl">Publication unavailable</h1>
          <button
            onClick={() => navigate(R.user.browse)}
            className="mt-5 inline-block text-amber-400 underline"
          >
            Return to catalog
          </button>
        </div>
      </main>
    )
  }

  const isPdf = Boolean(item.pdfData)

  return (
    <div
      ref={containerRef}
      className="flex h-screen w-screen flex-col overflow-hidden bg-[#1e2227] text-white"
    >
      {/* Reader Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#323842] bg-[#14181f] px-4">
        <div className="flex items-center gap-4">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#3a424e] bg-[#222834] px-3 py-1.5 text-xs font-medium text-gray-200 transition-colors hover:bg-[#2c3444] hover:text-white"
          >
            <ArrowLeft size={15} /> Back to details
          </button>
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-amber-400" />
            <h1 className="font-serif text-sm font-semibold text-white">
              {item.title}
            </h1>
            <span className="rounded bg-[#2a3442] px-2 py-0.5 text-[11px] font-sans font-medium text-amber-300">
              {item.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-800/80 bg-emerald-950/60 px-3 py-1 text-xs text-emerald-300">
            <BookOpen size={13} /> Protected Fullscreen Mode
          </span>
          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            className="flex items-center gap-1.5 rounded border border-[#3a424e] bg-[#222834] px-2.5 py-1.5 text-xs font-medium text-gray-200 hover:bg-[#2c3444] hover:text-white"
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span className="hidden sm:inline">
              {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            </span>
          </button>
        </div>
      </header>

      {/* FULL VIEW PDF CONTENT */}
      <div className="relative flex-1 w-full bg-[#525659]">
        {isPdf ? (
          <iframe
            src={`${item.pdfData}#toolbar=0&navpanes=0&view=FitH`}
            title={item.title}
            className="h-full w-full border-0"
          />
        ) : (
          <div className="mx-auto flex h-full max-w-4xl flex-col overflow-y-auto p-8 text-gray-200">
            <h2 className="font-serif text-3xl text-white">{item.title}</h2>
            <p className="mt-2 text-sm text-gray-400">By {item.author}</p>
            <div className="mt-8 whitespace-pre-wrap leading-relaxed text-base">
              {item.body || item.summary || "No document content uploaded yet."}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
