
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
      <section className="relative w-full h-[650px] md:h-[750px] overflow-hidden">

        {/* Full Background Slider */}
        <div className="absolute inset-0 z-0">
          <ImageSlider images={homeSliderImages} />
        </div>

        {/* Cinematic Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        {/* Hero Text */}
        <div className="relative z-20 flex items-center h-full max-w-6xl mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl"
          >
            <p className="text-yellow-400 text-xs md:text-sm tracking-[0.4em] uppercase mb-6">
              Welcome to my website
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
              Ideas, Creativity
              <span className="block text-yellow-400 mt-2">
                & Technology
              </span>
            </h1>

            <div className="w-24 h-[2px] bg-yellow-500 my-8" />

            <p className="text-gray-200 text-base md:text-xl leading-relaxed max-w-2xl">
              Exploring technology, building digital experiences
              and sharing knowledge through creativity and innovation.
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              {["Developer", "Designer", "Creator"].map((item) => (
                <span
                  key={item}
                  className="border border-yellow-500/40 rounded-full px-4 py-2 text-sm text-yellow-300 bg-black/40"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                href="/blog"
                className="px-8 py-3 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold transition-all duration-300 hover:scale-105"
              >
                Explore My Blogs →
              </Link>

              <Link
                href="/about"
                className="px-8 py-3 rounded-full border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black transition-all duration-300"
              >
                About Me
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BLOG */}
      <section className="py-16 md:py-20">
        <LatestBlogs limit={3} />
      </section>

      {/* SKILLS */}
      <section className="py-12 md:py-16">
        <LatestSkills />
      </section>

      {/* ABOUT */}
      <section className="py-12 md:py-16">
        <SectionDivider title="About Me" />
        <AboutSectionContainer />
      </section>

    </main>
  );
}
