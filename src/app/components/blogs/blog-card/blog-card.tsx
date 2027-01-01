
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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="h-full w-full"
    >
      <Link
        href={`/blog/${slug}`}
        className="
          group relative flex h-full min-h-[390px] flex-col
          overflow-hidden rounded-2xl
          border border-white/10
          bg-gradient-to-b from-zinc-900 to-[#090909]
          transition-all duration-500
          hover:-translate-y-2
          hover:border-yellow-500/60
          hover:shadow-[0_18px_45px_rgba(234,179,8,0.12)]
        "
      >

        {/* IMAGE */}
        <div className="relative h-56 w-full shrink-0 overflow-hidden sm:h-60 lg:h-64">

          <Image
            src={srcImage}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

          {/* LABEL */}
          {label && (
            <span className="absolute left-4 top-4 rounded-full border border-yellow-300/30 bg-yellow-500 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-black shadow-lg">
              {label}
            </span>
          )}

          {/* READ MORE */}
          <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full border border-yellow-400/60 bg-black/60 text-lg text-yellow-400 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            →
          </div>

          {/* GOLD LINE */}
          <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-yellow-600 via-yellow-300 to-transparent transition-all duration-700 group-hover:w-full" />

        </div>

        {/* CONTENT */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">

          <h3 className="line-clamp-3 text-lg font-bold leading-8 text-white transition-colors duration-300 group-hover:text-yellow-400 sm:text-xl">
            {title}
          </h3>

          <div className="mt-auto pt-7">

            <div className="mb-4 h-px w-full bg-gradient-to-r from-yellow-500/30 via-zinc-700 to-transparent" />

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">

              {/* DATE */}
              <span className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0 text-yellow-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="4" width="18" height="17" rx="2" strokeWidth="1.5" />
                  <path d="M16 2v4M8 2v4M3 10h18" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                {date}
              </span>

              {/* VISITS */}
              <span className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0 text-yellow-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="3" strokeWidth="1.5" />
                </svg>
                {visit_number}
              </span>

            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
