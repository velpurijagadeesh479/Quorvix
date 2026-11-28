import { useEffect } from "react"
import AdminShell from "../components/AdminShell"
import { usePlatform } from "../lib/PlatformContext"

export default function AdminLogs() {
  const { activity, fetchActivity } = usePlatform()

  useEffect(() => {
    if (fetchActivity) fetchActivity()
  }, [])
  return (
    <AdminShell title="Activity log">
      <div className="border border-navy-700">
        {activity.length ? (
          activity.map((entry) => (
            <div
              key={entry.id}
              className="grid gap-2 border-b border-navy-700 p-4 last:border-0 md:grid-cols-[180px_1fr]"
            >
              <time className="text-xs text-navy-500">
                {new Date(entry.time).toLocaleString()}
              </time>
              <p className="min-w-0 break-words text-sm">
                {entry.action}
                {entry.target ? `: ${entry.target}` : ""}
              </p>
            </div>
          ))
        ) : (
          <p className="p-10 text-center text-sm text-navy-500">
            No activity has been recorded.
          </p>
        )}
      </div>
    </AdminShell>
  )
}
