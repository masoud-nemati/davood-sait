
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { IBlogCardProps } from "./blog-card.types";

export const BlogCard: React.FC<IBlogCardProps> = ({
  srcImage,
  title,
  date,
  visit_number,
  slug,
  label,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="h-full"
    >
      <Link
        href={`/blog/${slug}`}
        className="
          group relative flex flex-col h-full
          overflow-hidden rounded-2xl
          bg-gradient-to-b from-zinc-900 to-[#090909]
          border border-zinc-800
          hover:border-yellow-500/70
          transition-all duration-500
          hover:-translate-y-2
          hover:shadow-[0_15px_45px_rgba(234,179,8,0.12)]
        "
      >
        {/* IMAGE */}
        <div className="relative h-52 sm:h-56 w-full overflow-hidden">

          <Image
            src={srcImage}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw,
                   (max-width: 1024px) 50vw,
                   33vw"
            className="
              object-cover
              transition-transform duration-1000
              ease-out
              group-hover:scale-110
            "
          />

          {/* Cinematic Overlay */}
          <div className="
            absolute inset-0
            bg-gradient-to-t
            from-black via-black/20 to-transparent
            opacity-90
          " />

          {/* Golden Glow */}
          <div className="
            absolute inset-0
            bg-gradient-to-tr
            from-yellow-500/10 via-transparent to-transparent
            opacity-0 group-hover:opacity-100
            transition-opacity duration-700
          " />

          {/* Label */}
          {label && (
            <span className="
              absolute top-4 left-4
              px-3 py-1.5
              rounded-full
              bg-yellow-500 text-black
              text-[10px] font-bold
              uppercase tracking-wider
              shadow-lg
            ">
              {label}
            </span>
          )}

          {/* Read More Indicator */}
          <div className="
            absolute bottom-4 right-4
            w-9 h-9 rounded-full
            border border-yellow-400/60
            bg-black/50 backdrop-blur-md
            flex items-center justify-center
            text-yellow-400
            opacity-0 translate-y-3
            group-hover:opacity-100
            group-hover:translate-y-0
            transition-all duration-500
          ">
            →
          </div>

          {/* Bottom Golden Line */}
          <div className="
            absolute bottom-0 left-0
            h-[2px] w-0
            bg-gradient-to-r
            from-yellow-600 via-yellow-300 to-transparent
            group-hover:w-full
            transition-all duration-700
          " />
        </div>

        {/* CONTENT */}
        <div className="flex flex-col flex-1 p-5 sm:p-6">

          {/* TITLE */}
          <h3 className="
            text-lg sm:text-xl
            font-semibold text-white
            leading-relaxed
            line-clamp-2
            group-hover:text-yellow-400
            transition-colors duration-300
          ">
            {title}
          </h3>

          {/* SPACER */}
          <div className="flex-1 min-h-5" />

          {/* DIVIDER */}
          <div className="
            w-full h-px
            bg-gradient-to-r
            from-yellow-500/30 via-zinc-700 to-transparent
            mb-4
          " />

          {/* META */}
          <div className="
            flex items-center justify-between
            gap-3 text-xs text-zinc-400
          ">

            {/* DATE */}
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-yellow-500/80"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <rect
                  x="3" y="4" width="18" height="17"
                  rx="2" strokeWidth="1.5"
                />
                <path
                  d="M16 2v4M8 2v4M3 10h18"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <span>{date}</span>
            </span>

            {/* VISITS */}
            <span className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-yellow-500/80"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                  strokeWidth="1.5"
                />
                <circle
                  cx="12" cy="12" r="3"
                  strokeWidth="1.5"
                />
              </svg>

              <span>{visit_number}</span>
            </span>

          </div>
        </div>
      </Link>
    </motion.div>
  );
};
