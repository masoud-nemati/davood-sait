
import CommentSection from "@/app/components/CommentSection/CommentSection"

export default function AboutComments() {
  return (
    <section
      id="comments"
      className="relative overflow-hidden px-5 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.035] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-gray-500">
            LET&apos;S CONNECT
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white sm:text-5xl">
            Leave a Comment
          </h2>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-gray-600 to-white" />

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            I would love to hear your thoughts, questions, and feedback.
            Feel free to share your comments.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] p-4 shadow-2xl shadow-black/30 sm:p-8">
          <CommentSection />
        </div>
      </div>
    </section>
  )
}
