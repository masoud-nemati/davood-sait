
const activities = [
  {
    number: "01",
    title: "TownLit Company",
    description: "Working on digital projects and technology.",
  },
  {
    number: "02",
    title: "Welding Company",
    description: "Working in the welding industry.",
  },
  {
    number: "03",
    title: "Programming Student",
    description: "Learning and improving my programming skills.",
  },
  {
    number: "04",
    title: "Theology Student",
    description: "Studying Christian theology and biblical teachings.",
  },
]

export default function AboutNow() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">

      {/* Heading */}
      <div className="mb-14 text-center">
        <span className="text-xs font-semibold tracking-[0.3em] text-gray-500">
          CURRENT ACTIVITIES
        </span>

        <h2 className="mt-4 text-3xl font-bold text-white sm:text-5xl">
          What I&apos;m Doing Now
        </h2>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-gray-600 to-white" />

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          Here are some of the projects, studies, and activities
          that are currently part of my life.
        </p>
      </div>

      {/* Activities */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        {activities.map((activity) => (
          <div
            key={activity.number}
            className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/25"
          >
            <span className="text-3xl font-light text-white/20">
              {activity.number}
            </span>

            <h3 className="mt-5 text-xl font-bold text-white">
              {activity.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              {activity.description}
            </p>
          </div>
        ))}

      </div>

      {/* Christian Guide Project */}
      <div className="group relative mt-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.015] p-7 sm:p-10">

        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/[0.04] blur-3xl" />

        <div className="relative">
          <span className="text-xs font-semibold tracking-[0.3em] text-gray-500">
            PERSONAL PROJECT
          </span>

          <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
            Building Christian Guide
          </h3>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
            I am currently developing Christian Guide, a Christian
            platform designed to help people grow in their faith
            through daily Bible reading, prayer, and quiet time.
            It is available in Persian, Turkish, English, and French.
          </p>

          <a
            href="https://christian.masoudnemati.com/fa"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white px-7 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-gray-300"
          >
            Visit Christian Guide
            <span aria-hidden="true">↗</span>
          </a>
        </div>

      </div>

    </section>
  )
}
