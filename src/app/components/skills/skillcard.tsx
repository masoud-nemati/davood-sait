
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
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="
        group relative flex h-full min-h-[225px] w-full flex-col
        overflow-hidden rounded-2xl
        border border-white/10
        bg-gradient-to-br from-zinc-900 via-[#111111] to-black
        p-6
        transition-all duration-500
        hover:border-yellow-500/50
        hover:shadow-[0_18px_45px_rgba(234,179,8,0.10)]
      "
    >
      {/* Golden Glow */}
      <div
        className="
          pointer-events-none absolute -right-16 -top-16
          h-36 w-36 rounded-full bg-yellow-500/10 blur-3xl
          opacity-0 transition-opacity duration-700
          group-hover:opacity-100
        "
      />

      <div className="relative z-10 flex flex-1 flex-col">

        {/* Icon and Level */}
        <div className="mb-7 flex items-center justify-between">

          <div
            className="
              flex h-14 w-14 items-center justify-center
              rounded-2xl border border-yellow-500/20
              bg-yellow-500/[0.06]
              transition-all duration-500
              group-hover:border-yellow-500/50
              group-hover:bg-yellow-500/10
            "
          >
            <Image
              src={logo}
              alt={`${name} logo`}
              width={36}
              height={36}
              className="object-contain transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="rounded-full border border-yellow-500/20 bg-yellow-500/[0.06] px-3 py-1.5">
            <span className="text-sm font-bold tabular-nums text-yellow-400">
              {safeLevel}%
            </span>
          </div>

        </div>

        {/* Skill Information */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-yellow-400">
            {name}
          </h3>

          <p className="mt-2 text-xs text-zinc-500">
            Skill Proficiency
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-auto">
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-zinc-800"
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
                bg-gradient-to-r from-yellow-700 via-yellow-400 to-amber-300
                shadow-[0_0_12px_rgba(234,179,8,0.35)]
              "
            />
          </div>
        </div>

      </div>

      {/* Bottom Decoration */}
      <div
        className="
          absolute bottom-0 left-0 h-[2px] w-0
          bg-gradient-to-r from-yellow-600 via-yellow-400 to-transparent
          transition-all duration-700 group-hover:w-full
        "
      />

    </motion.div>
  );
}
