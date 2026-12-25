
"use client";

import { motion } from "framer-motion";

import SkillCard from "@/app/components/skills/skillcard";
import BreadCrumbs from "@/app/components/bread-crumbs/bread-crumbs";

import type { BreadCrumbItem } from "@/app/components/bread-crumbs/bread-crumbs.types";

import {
  programmingSkills,
  industrialSkills,
} from "@/data/skills.data";

const breadcrumbItems: BreadCrumbItem[] = [
  { label: "Home", url: "/home" },
  { label: "Skills", url: "/skills" },
];

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white pb-20">

      {/* BREADCRUMBS */}
      <div className="max-w-7xl mx-auto px-5 pt-6">
        <BreadCrumbs items={breadcrumbItems} />
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden py-20 md:py-28 text-center">

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-1/2 -translate-x-1/2
            w-80 h-40 bg-yellow-500/10 blur-[100px] rounded-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 px-5"
        >
          <p className="text-yellow-500 text-xs tracking-[0.4em]
            uppercase mb-5">
            My Expertise
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl
            font-bold tracking-tight">
            My <span className="text-yellow-400">Skills</span>
          </h1>

          <div className="w-24 h-[2px] mx-auto my-7
            bg-gradient-to-r from-transparent
            via-yellow-400 to-transparent" />

          <p className="max-w-2xl mx-auto text-gray-400
            text-sm sm:text-base md:text-lg leading-relaxed">
            A combination of technical knowledge, programming
            experience and industrial expertise.
          </p>
        </motion.div>
      </section>

      {/* PROGRAMMING SKILLS */}
      <section className="max-w-7xl mx-auto px-5 py-10">

        <div className="mb-10">
          <p className="text-yellow-500 text-xs
            tracking-[0.3em] uppercase mb-3">
            01 / Technology
          </p>

          <h2 className="text-2xl sm:text-3xl
            font-bold text-white">
            Programming Skills
          </h2>

          <div className="mt-4 w-16 h-[2px] bg-yellow-500" />
        </div>

        <div className="
          grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-3 xl:grid-cols-4
          gap-5 md:gap-7
        ">
          {programmingSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <SkillCard {...skill} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* INDUSTRIAL SKILLS */}
      <section className="max-w-7xl mx-auto px-5 py-14">

        <div className="mb-10">
          <p className="text-yellow-500 text-xs
            tracking-[0.3em] uppercase mb-3">
            02 / Industry
          </p>

          <h2 className="text-2xl sm:text-3xl
            font-bold text-white">
            Industrial Skills
          </h2>

          <div className="mt-4 w-16 h-[2px] bg-yellow-500" />
        </div>

        <div className="
          grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-3 xl:grid-cols-4
          gap-5 md:gap-7
        ">
          {industrialSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <SkillCard {...skill} />
            </motion.div>
          ))}
        </div>
      </section>

    </main>
  );
}
