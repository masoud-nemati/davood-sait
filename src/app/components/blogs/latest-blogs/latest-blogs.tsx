
import { BlogsData } from "@/data/blogs.data";
import { BlogCard } from "../blog-card";

type LatestBlogsProps = {
  limit?: number;
};

const LatestBlogs = ({ limit = 4 }: LatestBlogsProps) => {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">

      {/* Section Heading */}
      <div className="flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">

        <div>
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.3em] text-yellow-500">
            MY LATEST UPDATES
          </span>

          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Latest Blog & Events
          </h2>

          <p className="mt-3 text-sm text-gray-500 sm:text-base">
            Discover my latest articles, stories and thoughts.
          </p>
        </div>

        <span className="text-sm text-gray-500">
          Latest Articles
        </span>

      </div>

      {/* Blog Cards */}
      <div className="mt-8 grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

        {BlogsData.slice(0, limit).map((blog) => (
          <div
            key={blog.slug}
            className="w-full max-w-[380px] transition duration-300 hover:-translate-y-1"
          >
            <BlogCard
              id={blog.id}
              srcImage={blog.srcImage}
              label={blog.label}
              title={blog.title}
              date={blog.date}
              visit_number={blog.visit_number}
              slug={blog.slug}
            />
          </div>
        ))}

      </div>

    </section>
  );
};

export default LatestBlogs;
