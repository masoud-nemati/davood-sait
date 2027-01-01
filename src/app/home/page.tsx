
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import ImageSlider from "@/app/components/ImageSlider/ImageSlider";
import LatestBlogs from "@/app/components/blogs/latest-blogs/latest-blogs";
import LatestSkills from "@/app/latestskills/LatestSkills";
import AboutSectionContainer from "@/app/components/abouts/AboutSection";
import SectionDivider from "@/app/components/ui/SectionDivider";

import { homeSliderImages } from "@/data/sliders";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative h-[560px] w-full overflow-hidden sm:h-[620px] lg:h-[700px]">

        <div className="absolute inset-0 z-0">
          <ImageSlider images={homeSliderImages} />
        </div>

        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-10">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-yellow-400 sm:text-sm sm:tracking-[0.4em]">
              Welcome to my website
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
              Ideas, Creativity
              <span className="mt-2 block text-yellow-400">
                & Technology
              </span>
            </h1>

            <div className="my-7 h-[2px] w-20 bg-yellow-500 sm:my-8 sm:w-24" />

            <p className="max-w-2xl text-base leading-relaxed text-gray-200 sm:text-lg lg:text-xl">
              Exploring technology, building digital experiences
              and sharing knowledge through creativity and innovation.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {["Developer", "Designer", "Creator"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-yellow-500/40 bg-black/40 px-4 py-2 text-sm text-yellow-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/blog"
                className="rounded-full bg-yellow-500 px-7 py-3 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-yellow-400"
              >
                Explore My Blogs →
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-yellow-500 px-7 py-3 text-yellow-400 transition duration-300 hover:bg-yellow-500 hover:text-black"
              >
                About Me
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BLOG */}
      <section className="py-10 sm:py-12 lg:py-14">
        <LatestBlogs limit={3} />
      </section>

      {/* SKILLS */}
      <section className="py-8 sm:py-10 lg:py-12">
        <LatestSkills />
      </section>

      {/* ABOUT */}
      <section className="pb-12 pt-8 sm:pb-16 sm:pt-10">
        <SectionDivider title="About Me" />
        <AboutSectionContainer />
      </section>

    </main>
  );
}
