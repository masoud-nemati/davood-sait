"use client";

import React from "react";
import { AllBlogsProps } from "./all-blogs.types";
import { BlogCard } from "../blog-card";
import { motion } from "framer-motion";

const AllBlogs: React.FC<AllBlogsProps> = ({ visibleBlogs }) => {
  return (
    <section className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-12 sm:pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase mb-3">
            Latest Articles
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Blogs
          </h1>

          <div className="w-16 h-[2px] bg-yellow-500 mt-5 mb-4" />

          <p className="text-gray-400 text-sm sm:text-base max-w-xl">
            Thoughts, tutorials and insights about technology, design and creativity.
          </p>
        </motion.div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {visibleBlogs.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No blogs found.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {visibleBlogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <BlogCard
                  id={blog.id}
                  srcImage={blog.srcImage}
                  label={blog.label}
                  title={blog.title}
                  date={blog.date}
                  visit_number={blog.visit_number}
                  slug={blog.slug}
                  content={blog.content}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AllBlogs;