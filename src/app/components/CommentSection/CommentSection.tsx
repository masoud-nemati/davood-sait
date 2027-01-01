
"use client"

import { useState } from "react"

const ACCESS_KEY = "34fb3d4e-60b9-4103-a84c-45587fc9dea2"

export default function CommentSection() {
  const [name, setName] = useState("")
  const [text, setText] = useState("")
  const [sentMessage, setSentMessage] = useState(false)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  const addComment = async () => {
    if (!name.trim() || !text.trim()) {
      setError(true)
      setSentMessage(false)
      return
    }

    setLoading(true)
    setError(false)
    setSentMessage(false)

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "New Comment from Personal Website",
          from_name: name.trim(),
          message: text.trim(),
        }),
      })

      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error("Submission failed")
      }

      setName("")
      setText("")
      setSentMessage(true)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl">

      {/* Form Header */}
      <div className="mb-8 text-center">
        <h3 className="text-xl font-bold text-white sm:text-2xl">
          Share Your Thoughts
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          Your feedback and suggestions are always welcome.
        </p>
      </div>

      {/* Form */}
      <div className="space-y-6">

        {/* Name */}
        <div>
          <label
            htmlFor="comment-name"
            className="mb-2 block text-sm font-medium text-gray-300"
          >
            Your Name
          </label>

          <input
            id="comment-name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            disabled={loading}
            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-white/40 focus:bg-white/[0.07] disabled:opacity-50"
          />
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="comment-message"
            className="mb-2 block text-sm font-medium text-gray-300"
          >
            Your Message
          </label>

          <textarea
            id="comment-message"
            placeholder="Write your comment or suggestion here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={3000}
            rows={6}
            disabled={loading}
            className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-gray-600 focus:border-white/40 focus:bg-white/[0.07] disabled:opacity-50"
          />

          <p className="mt-2 text-right text-xs text-gray-600">
            {text.length}/3000
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={addComment}
          disabled={loading}
          className="group flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-black transition-all duration-300 hover:bg-gray-300 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-48"
        >
          {loading ? "Sending..." : "Send Message"}

          {!loading && (
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          )}
        </button>

        {/* Success Message */}
        {sentMessage && (
          <div
            role="status"
            className="rounded-xl border border-green-500/20 bg-green-500/[0.06] p-4 text-sm text-green-400"
          >
            ✓ Thank you! Your message has been sent successfully.
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-400"
          >
            Please enter your name and message, or try sending again.
          </div>
        )}

      </div>
    </div>
  )
}
