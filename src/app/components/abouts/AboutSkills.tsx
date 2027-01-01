
const skills = [
  {
    number: "01",
    title: "CO2 Welding",
    category: "Technical Skill",
    description: "Professional experience in CO2 welding.",
  },
  {
    number: "02",
    title: "Argon Welding",
    category: "Technical Skill",
    description: "Experience in Argon welding techniques.",
  },
  {
    number: "03",
    title: "Laser Welding",
    category: "Technical Skill",
    description: "Knowledge and experience in laser welding.",
  },
  {
    number: "04",
    title: "Christian Theology",
    category: "Education & Faith",
    description: "Studying Christian theology and biblical teachings.",
  },
  {
    number: "05",
    title: "Editor",
    category: "Creative Skill",
    description: "Content editing and digital publishing.",
  },
]

export default function AboutSkills() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-20 sm:py-28">

      {/* Heading */}
      <div className="mb-14 text-center">
        <span className="text-xs font-semibold tracking-[0.3em] text-gray-500">
          WHAT I DO
        </span>

        <h2 className="mt-4 text-3xl font-bold text-white sm:text-5xl">
          Skills & Expertise
        </h2>

        <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-gray-600 to-white" />

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
          A combination of technical abilities, creativity, and continuous learning.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {skills.map((skill) => (
          <div
            key={skill.number}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.015] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-white/25 hover:shadow-xl hover:shadow-black/30"
          >

            <div className="mb-7 flex items-center justify-between">
              <span className="text-3xl font-light text-white/20">
                {skill.number}
              </span>

              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] tracking-wide text-gray-400">
                {skill.category}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white transition-colors group-hover:text-gray-300">
              {skill.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              {skill.description}
            </p>

            <div className="mt-7 h-px w-full bg-gradient-to-r from-white/20 to-transparent" />

          </div>
        ))}

      </div>

    </section>
  )
}
