
export default function AboutJourney() {
  return (
    <section
      id="journey"
      className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28"
    >
      {/* Section Heading */}
      <div className="mb-12 text-center">
        <span className="mb-4 inline-block text-xs font-semibold tracking-[0.3em] text-gray-500">
          MY STORY
        </span>

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          My Journey
        </h2>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-gray-600 to-white" />

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          Every journey has a story. Here is a little part of mine.
        </p>
      </div>

      {/* Main Card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.015] p-6 shadow-2xl shadow-black/40 sm:p-10 lg:p-12">

        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/[0.035] blur-3xl" />

        <div className="relative space-y-7 text-base leading-8 text-gray-400 sm:text-lg">

          <p>
            Programming is my passion, and{" "}
            <span className="font-semibold text-white">
              I love it and am constantly striving to grow in coding.
            </span>{" "}
            Right now, I&apos;m diving into JavaScript, TypeScript, React, and Kotlin.
          </p>

          <p>
            God has helped me a lot and has changed my life. My faith is an
            important part of who I am and guides me through every season
            of my journey.
          </p>

          <p>
            I also built{" "}
            <a
              href="https://christian.masoudnemati.com/fa"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gray-200 underline decoration-gray-600 underline-offset-4 transition hover:text-white hover:decoration-white"
            >
              Christian Guide
            </a>
            , a free website for daily Bible reading, prayer and quiet time
            in Persian, Turkish, English and French.
          </p>

          <p>
            You can also explore{" "}
            <a
              href="https://christian.masoudnemati.com/fa/quiet-time"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gray-200 underline decoration-gray-600 underline-offset-4 transition hover:text-white hover:decoration-white"
            >
              What is quiet time? / رازگاهان چیست؟
            </a>
            {" "}to learn more.
          </p>

          <p>
            But above all, my family means so much to me. I live with my
            wonderful wife and our two amazing kids. They are my biggest
            motivation to keep going and never give up.
          </p>

          <p>
            I used to live in Iran, but now I&apos;m in Turkey. Moving here
            has come with its challenges, but it has also given me the
            opportunity to learn new things and face new experiences.
          </p>

          <p>
            I&apos;m always eager to learn and improve my skills. My dreams
            are big, and I hope that one day, I can make a positive impact
            on the world through my work.
          </p>

        </div>

        {/* Bottom Decoration */}
        <div className="mt-10 border-t border-white/10 pt-7">
          <p className="text-center text-sm font-medium italic tracking-wide text-gray-500">
            Keep learning. Keep growing. Keep believing.
          </p>
        </div>

      </div>
    </section>
  )
}
