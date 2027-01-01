
export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-black px-6 py-28 text-center text-white sm:py-36">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-white/[0.06] blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-gray-500/[0.06] blur-[100px]" />
      </div>

      {/* Hero Content */}
      <div className="mx-auto max-w-4xl">

        <span className="mb-6 inline-block rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-medium tracking-[0.25em] text-gray-400 sm:text-sm">
          WELCOME TO MY WORLD
        </span>

        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
          I am{" "}
          <span className="bg-gradient-to-r from-gray-300 via-white to-gray-500 bg-clip-text text-transparent">
            Masoud
          </span>
        </h1>

        <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />

        <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
          Welcome to my personal space. A place where I share my journey,
          experiences, skills, and the things that inspire me.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#journey"
            className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-black"
          >
            Explore My Journey
          </a>

          <a
            href="#comments"
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-gray-300"
          >
            Get in Touch
          </a>
        </div>

      </div>
    </section>
  )
}
