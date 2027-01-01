
import Link from "next/link";

import SkillCard from "@/app/components/skills/skillcard";
import {
  programmingSkills,
  industrialSkills,
} from "@/data/skills.data";

export default function LatestSkills() {
  const allSkills = [...programmingSkills, ...industrialSkills];
  const latestSkills = allSkills.slice(0, 4);

  return (
    <section className="mx-auto w-full max-w-7xl px-5 text-white sm:px-8 lg:px-10">

      {/* SECTION HEADER */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">

        <div>
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.3em] text-yellow-500">
            MY EXPERTISE
          </span>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            My Skills
          </h2>

          <p className="mt-3 text-sm text-gray-500 sm:text-base">
            Technical knowledge, creativity and professional experience.
          </p>
        </div>

        <span className="text-sm text-gray-500">
          {allSkills.length} Skills
        </span>

      </div>

      {/* SKILL CARDS */}
      <div className="mt-8 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">

        {latestSkills.map((skill) => (
          <div
            key={skill.name}
            className="w-full max-w-[300px] transition duration-300 hover:-translate-y-1"
          >
            <SkillCard {...skill} />
          </div>
        ))}

      </div>

      {/* VIEW ALL */}
      <div className="mt-9 text-center">
        <Link
          href="/skills"
          className="inline-flex items-center gap-3 rounded-full border border-yellow-500/50 px-7 py-3 text-sm font-semibold text-yellow-400 transition duration-300 hover:bg-yellow-500 hover:text-black"
        >
          View All Skills
          <span aria-hidden="true">→</span>
        </Link>
      </div>

    </section>
  );
}
