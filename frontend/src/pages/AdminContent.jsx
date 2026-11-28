import { CheckCircle2, Edit2, FileText, Plus, Search, Trash2, Upload, X } from "lucide-react"
import { useEffect, useState } from "react"
import AdminShell from "../components/AdminShell"
import { usePlatform } from "../lib/PlatformContext"

export const CATEGORIES = [
  "Science and Technology",
  "Arts and Humanities",
  "Social Sciences",
  "Medicine and Health Sciences",
]

const empty = {
  title: "",
  author: "",
  category: "Science and Technology",
  summary: "",
  body: "",
  pdfData: "",
  pdfName: "",
  status: "Published",
}

export default function AdminContent() {
  const { content, createContentItem, updateContentItem, deleteContentItem, fetchContent, log } = usePlatform()
  const [query, setQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [editing, setEditing] = useState(null)
  const [notice, setNotice] = useState("")

  useEffect(() => {
    if (fetchContent) fetchContent()
  }, [])

  const results = content.filter((item) => {
    const matchesQuery = `${item.title} ${item.author}`.toLowerCase().includes(query.toLowerCase())
    const matchesCat = selectedCategory === "all" || item.category === selectedCategory
    return matchesQuery && matchesCat
  })

  async function save(record) {
    setEditing(null)
    setNotice("Saving publication...")
    if (record.id) {
      if (updateContentItem) await updateContentItem(record.id, record)
      log("Updated publication", record.title)
    } else {
      if (createContentItem) await createContentItem(record)
      log("Created publication", record.title)
    }
    setNotice("Publication saved successfully.")
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item.title}"?`)) return
    setNotice(`Deleting "${item.title}"...`)
    if (deleteContentItem) await deleteContentItem(item.id)
    log("Deleted publication", item.title)
    setNotice("Publication deleted.")
  }

  return (
    <AdminShell title="Content Publications">
      {/* Category Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-[#d8ddd7] pb-4">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
            selectedCategory === "all"
              ? "bg-[#304b42] !text-white shadow-sm"
              : "border border-[#cfd7d2] bg-white text-[#4a5f57] hover:border-[#304b42] hover:text-[#263a34]"
          }`}
        >
          All Categories ({content.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = content.filter((i) => i.category === cat).length
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedCategory === cat
                  ? "bg-[#304b42] !text-white shadow-sm"
                  : "border border-[#cfd7d2] bg-white text-[#4a5f57] hover:border-[#304b42] hover:text-[#263a34]"
              }`}
            >
              {cat} ({count})
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search publications</span>
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-500"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search publications by title or author..."
            className="w-full border border-navy-700 bg-navy-800 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-amber-400"
          />
        </label>
        <button
          onClick={() => setEditing(empty)}
          className="flex h-12 items-center justify-center gap-2 bg-amber-500 px-5 font-semibold text-navy-950 hover:bg-amber-400"
        >
          <Plus size={16} /> New Publication
        </button>
      </div>

      {notice && (
        <p className="mt-4 flex items-center gap-2 text-sm text-emerald-400">
          <CheckCircle2 size={16} /> {notice}
        </p>
      )}

      <div className="mt-6 border border-navy-700 bg-navy-800">
        {results.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-navy-700 bg-navy-900 text-xs uppercase tracking-wider text-navy-400">
                <tr>
                  <th className="p-4">Title & Author</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">PDF Document</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-700">
                {results.map((item) => (
                  <tr key={item.id} className="hover:bg-navy-750">
                    <td className="p-4">
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="text-xs text-navy-400">{item.author}</p>
                    </td>
                    <td className="p-4">
                      <span className="inline-block rounded bg-navy-900 px-2 py-1 text-xs text-amber-300">
                        {item.category || "Unassigned"}
                      </span>
                    </td>
                    <td className="p-4">
                      {item.pdfName ? (
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                          <FileText size={14} /> {item.pdfName}
                        </span>
                      ) : (
                        <span className="text-xs text-navy-500">No PDF attached</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-xs ${
                          item.status === "Published"
                            ? "bg-emerald-950 text-emerald-300"
                            : "bg-amber-950 text-amber-300"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setEditing(item)}
                        className="mr-3 p-1.5 text-navy-300 hover:text-white"
                        title="Edit publication"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => remove(item)}
                        className="p-1.5 text-red-400 hover:text-red-300"
                        title="Delete publication"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-10 text-center text-sm text-navy-400">
            No publications found matching current filters.
          </p>
        )}
      </div>

      {editing && (
        <Editor
          record={editing}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
    </AdminShell>
  )
}

function Editor({ record, onClose, onSave }) {
  const [form, setForm] = useState(record)
  const [error, setError] = useState("")
  const [fileName, setFileName] = useState(record.pdfName || "")

  function field(key, value) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function handlePdfFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      return setError("Only PDF files (.pdf) are permitted.")
    }
    setError("")
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = (event) => {
      const base64 = event.target?.result
      setForm((current) => ({
        ...current,
        pdfData: base64,
        pdfName: file.name,
      }))
    }
    reader.readAsDataURL(file)
  }

  function submit(event) {
    event.preventDefault()
    if (!form.title.trim()) return setError("Title is required.")
    if (!form.author.trim()) return setError("Author is required.")
    if (!form.pdfData) {
      return setError("Please attach a PDF document. Readers access publications by PDF only.")
    }
    onSave(form)
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4">
      <div className="mx-auto my-6 max-w-2xl border border-navy-700 bg-navy-800 p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-white">
            {record.id ? "Edit publication" : "New publication"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-navy-400 hover:text-white"
            aria-label="Close editor"
          >
            <X size={18} />
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded bg-red-900/40 p-3 text-sm text-red-300">
            {error}
          </p>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm text-navy-300">
            Title
            <input
              value={form.title}
              onChange={(event) => field("title", event.target.value)}
              placeholder="e.g. Quantum Computing Innovations"
              className="mt-1 w-full border border-navy-700 bg-navy-900 p-3 text-white outline-none focus:border-amber-400"
            />
          </label>

          <label className="block text-sm text-navy-300">
            Author
            <input
              value={form.author}
              onChange={(event) => field("author", event.target.value)}
              placeholder="e.g. Dr. Jane Doe"
              className="mt-1 w-full border border-navy-700 bg-navy-900 p-3 text-white outline-none focus:border-amber-400"
            />
          </label>

          <label className="block text-sm text-navy-300">
            Category
            <select
              value={form.category}
              onChange={(event) => field("category", event.target.value)}
              className="mt-1 w-full border border-navy-700 bg-navy-900 p-3 text-white outline-none focus:border-amber-400"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm text-navy-300">
            Summary / Abstract
            <textarea
              value={form.summary}
              onChange={(event) => field("summary", event.target.value)}
              rows={3}
              placeholder="Short summary of this publication..."
              className="mt-1 w-full border border-navy-700 bg-navy-900 p-3 text-white outline-none focus:border-amber-400"
            />
          </label>

          {/* PDF ONLY UPLOAD SECTION */}
          <div className="rounded border-2 border-dashed border-navy-600 bg-navy-900/60 p-5 text-center">
            <Upload size={24} className="mx-auto text-amber-400" />
            <p className="mt-2 text-sm font-semibold text-white">
              Upload PDF Document (PDF Only)
            </p>
            <p className="mt-1 text-xs text-navy-400">
              Users will read this publication exclusively through this PDF document.
            </p>
            <label className="mt-3 inline-block cursor-pointer bg-navy-700 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-600">
              Select PDF file
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handlePdfFile}
                className="hidden"
              />
            </label>
            {fileName && (
              <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-emerald-400">
                <FileText size={14} /> Attached: {fileName}
              </p>
            )}
          </div>

          <label className="block text-sm text-navy-300">
            Status
            <select
              value={form.status}
              onChange={(event) => field("status", event.target.value)}
              className="mt-1 w-full border border-navy-700 bg-navy-900 p-3 text-white outline-none focus:border-amber-400"
            >
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </label>

          <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="h-11 border border-navy-600 px-5 text-sm text-navy-300 hover:text-white"
            >
              Cancel
            </button>
            <button className="h-11 bg-amber-500 px-6 font-semibold text-navy-950 hover:bg-amber-400">
              Save Publication
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
