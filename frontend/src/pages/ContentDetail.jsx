import { ArrowLeft, BookOpen, FileText, Send, Star } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import Footer from "../components/Footer"
import PageTransition from "../components/PageTransition"
import { usePlatform } from "../lib/PlatformContext"
import { useAuth } from "../lib/AuthContext"
import { R } from "../lib/routes"

const GATEWAY_BASE = "http://localhost:8080/api"

export default function ContentDetail({ portal = false }) {
  const { id } = useParams()
  const { content } = usePlatform()
  const { session } = useAuth()
  const item = content.find(
    (entry) => String(entry.id) === String(id) && entry.status === "Published",
  )

  const [reviews, setReviews] = useState([])
  const [rating, setRating] = useState(5)
  const [reviewText, setReviewText] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (id) {
      fetch(`${GATEWAY_BASE}/content/reviews/${id}`)
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => {
          if (Array.isArray(data)) setReviews(data)
        })
        .catch(() => {})
    }
  }, [id])

  async function submitReview(e) {
    e.preventDefault()
    if (!reviewText.trim()) return
    setSubmitting(true)
    setMessage("")
    try {
      const res = await fetch(`${GATEWAY_BASE}/content/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contentId: Number(id),
          userId: session?.id || null,
          userName: session?.name || "Reader",
          rating: Number(rating),
          reviewText: reviewText.trim(),
        }),
      })
      if (res.ok) {
        const newRev = await res.json()
        setReviews([newRev, ...reviews])
        setReviewText("")
        setMessage("Review posted successfully!")
      }
    } catch {
      setMessage("Failed to submit review. Try again.")
    } finally {
      setSubmitting(false)
    }
  }

  if (!item) {
    return (
      <main className="min-h-screen bg-navy-900 px-5 pt-32 text-white">
        <div className="mx-auto max-w-3xl border-y border-navy-700 py-14">
          <h1 className="font-serif text-4xl">Publication not found</h1>
          <Link
            to={portal ? R.user.browse : R.browse}
            className="mt-6 inline-block text-amber-400"
          >
            Return to catalog
          </Link>
        </div>
      </main>
    )
  }

  return (
    <PageTransition>
      <main className="min-h-screen bg-navy-900 px-5 pb-24 pt-28 text-white sm:px-8">
        <article className="mx-auto max-w-4xl">
          <Link
            to={portal ? R.user.browse : R.browse}
            className="inline-flex items-center gap-2 text-sm text-navy-400 hover:text-white"
          >
            <ArrowLeft size={15} /> Back to catalog
          </Link>
          <p className="mt-16 text-xs uppercase tracking-[0.2em] text-amber-400">
            {item.category}
          </p>
          <h1 className="mt-5 break-words font-serif text-4xl leading-tight sm:text-6xl">
            {item.title}
          </h1>
          <p className="mt-5 text-lg text-navy-300">By {item.author}</p>
          {item.summary && (
            <p className="mt-10 max-w-3xl text-lg leading-8 text-navy-300">
              {item.summary}
            </p>
          )}

          {item.pdfName && (
            <div className="mt-6 flex items-center gap-2 rounded border border-navy-700 bg-navy-800/80 p-3 text-sm text-emerald-400">
              <FileText size={18} />
              <span>Format: <strong>PDF Document ({item.pdfName})</strong></span>
            </div>
          )}

          <div className="mt-12 border-t border-navy-700 pt-8">
            <Link
              to={session ? R.user.reader(item.id) : R.login}
              className="inline-flex h-12 items-center gap-2 bg-amber-500 px-6 font-semibold text-navy-950 hover:bg-amber-400"
            >
              <BookOpen size={17} />{" "}
              {session ? "Read PDF Publication" : "Sign in to read"}
            </Link>
          </div>

          {/* REVIEWS SECTION */}
          <section className="mt-20 border-t border-navy-700 pt-12">
            <h2 className="font-serif text-2xl">Reader Reviews & Discussions</h2>
            <p className="mt-1 text-sm text-navy-400">
              Share your thoughts and critical analysis on this publication.
            </p>

            {session ? (
              <form onSubmit={submitReview} className="mt-6 rounded border border-navy-700 bg-navy-800 p-5">
                <h3 className="text-sm font-semibold text-white">Write a Review</h3>
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs text-navy-400">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star
                        size={18}
                        className={star <= rating ? "fill-amber-400 text-amber-400" : "text-navy-600"}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="What are your thoughts on this publication?"
                  rows={3}
                  className="mt-3 w-full border border-navy-700 bg-navy-900 p-3 text-sm text-white outline-none focus:border-amber-400"
                  required
                />
                <div className="mt-3 flex items-center justify-between">
                  {message && <span className="text-xs text-emerald-400">{message}</span>}
                  <button
                    disabled={submitting}
                    className="ml-auto inline-flex items-center gap-2 bg-[#304b42] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#3d6054]"
                  >
                    <Send size={13} /> {submitting ? "Posting..." : "Submit Review"}
                  </button>
                </div>
              </form>
            ) : (
              <p className="mt-4 text-sm text-navy-400">
                <Link to={R.login} className="text-amber-400 underline">
                  Sign in
                </Link>{" "}
                to leave a review.
              </p>
            )}

            <div className="mt-8 space-y-4">
              {reviews.length ? (
                reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-navy-800 pb-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-white">{rev.userName}</span>
                        <div className="flex text-amber-400">
                          {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                            <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </div>
                      <time className="text-xs text-navy-500">
                        {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : ""}
                      </time>
                    </div>
                    <p className="mt-2 text-sm text-navy-300">{rev.reviewText}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-navy-500">No reviews yet. Be the first to review!</p>
              )}
            </div>
          </section>
        </article>
      </main>
      {!portal && <Footer />}
    </PageTransition>
  )
}
