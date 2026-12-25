
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type SkillCardProps = {
  name: string;
  level: number;
  logo: string;
};

export default function SkillCard({
  name,
  level,
  logo,
}: SkillCardProps) {
  const safeLevel = Math.min(100, Math.max(0, level));

  return (
    <motion.div
      whileHover={{ y: -7 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="
        group relative h-full overflow-hidden
        rounded-2xl
        border border-zinc-800
        bg-gradient-to-br from-zinc-900 via-[#111111] to-black
        p-6
        transition-all duration-500
        hover:border-yellow-500/60
        hover:shadow-[0_15px_40px_rgba(234,179,8,0.10)]
      "
    >

      {/* Golden Glow */}
      <div className="
        absolute -top-16 -right-16
        h-36 w-36 rounded-full
        bg-yellow-500/10 blur-3xl
        opacity-0 group-hover:opacity-100
        transition-opacity duration-700
        pointer-events-none
      " />

      {/* Card Content */}
      <div className="relative z-10">

        {/* Icon and Level */}
        <div className="flex items-center justify-between mb-7">

          <div className="
            flex items-center justify-center
            w-14 h-14 rounded-xl
            border border-yellow-500/20
            bg-yellow-500/5
            group-hover:bg-yellow-500/10
            group-hover:border-yellow-500/50
            transition-all duration-500
          ">
            <Image
              src={logo}
              alt={`${name} logo`}
              width={34}
              height={34}
              className="object-contain"
            />
          </div>

          <span className="
            text-sm font-semibold
            text-yellow-400
            tabular-nums
          ">
            {safeLevel}%
          </span>

        </div>

        {/* Skill Name */}
        <h3 className="
          text-lg font-semibold
          text-white
          group-hover:text-yellow-400
          transition-colors duration-300
        ">
          {name}
        </h3>

        <p className="
          text-xs text-zinc-500
          mt-1 mb-5
        ">
          Skill Proficiency
        </p>

        {/* Progress Bar */}
        <div
          className="
            w-full h-2
            rounded-full
            bg-zinc-800
            overflow-hidden
          "
          role="progressbar"
          aria-label={`${name} proficiency`}
          aria-valuenow={safeLevel}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${safeLevel}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
              delay: 0.15,
            }}
            className="
              h-full rounded-full
              bg-gradient-to-r
              from-yellow-700 via-yellow-400 to-amber-300
              shadow-[0_0_12px_rgba(234,179,8,0.35)]
            "
          />
        </div>

      </div>

      {/* Bottom Decoration */}
      <div className="
        absolute bottom-0 left-0
        h-[2px] w-0
        bg-gradient-to-r
        from-yellow-600 via-yellow-400 to-transparent
        group-hover:w-full
        transition-all duration-700
      " />

    </motion.div>
  );
}
