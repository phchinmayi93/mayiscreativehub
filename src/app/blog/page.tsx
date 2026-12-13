
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface Blog {
  _id?: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  category?: string;
  featuredImage?: string;
  author?: string;
  status?: string;
  publishedAt?: string;
  createdAt?: string;
  tags?: string[];
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // ============================================
  // FETCH PUBLISHED BLOGS
  // ============================================

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/blogs", {
          method: "GET",
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || result.success === false) {
          throw new Error(
            result.message || "Unable to load blog articles."
          );
        }

        // Supports common API response structures.
        const records = Array.isArray(result)
          ? result
          : Array.isArray(result.blogs)
          ? result.blogs
          : Array.isArray(result.data)
          ? result.data
          : Array.isArray(result.posts)
          ? result.posts
          : [];

        // Never show drafts on the public website.
        const publishedBlogs = records.filter(
          (blog: Blog) =>
            String(blog.status || "").toLowerCase() === "published"
        );

        setBlogs(publishedBlogs);

      } catch (err) {
        console.error("Blog fetch error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading blogs."
        );

      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  // ============================================
  // CATEGORIES
  // ============================================

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        blogs
          .map((blog) => blog.category?.trim())
          .filter((category): category is string => Boolean(category))
      )
    );

    return ["All", ...uniqueCategories];
  }, [blogs]);

  // ============================================
  // FILTER BLOGS
  // ============================================

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        (blog.excerpt || "")
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (blog.category || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        blog.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [blogs, search, selectedCategory]);

  // ============================================
  // DATE FORMAT
  // ============================================

  function formatDate(blog: Blog) {
    const dateValue = blog.publishedAt || blog.createdAt;

    if (!dateValue) return "";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // ============================================
  // IMAGE URL
  // ============================================

  function getImage(blog: Blog) {
    const image = blog.featuredImage?.trim();

    if (!image) return null;

    return image;
  }

  // ============================================
  // FEATURED BLOG
  // ============================================

  const featuredBlog = filteredBlogs[0];

  // ============================================
  // PAGE UI
  // ============================================

  return (
    <main className="min-h-screen bg-[#F7F8FC] text-slate-900">

      {/* ======================================
          HERO SECTION
      ====================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#071B35] via-[#102C50] to-[#07152B] px-5 py-20 text-white md:py-28">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="mb-5 text-sm font-semibold uppercase tracking-[4px] text-cyan-300">
              MAYI'S CREATIVE HUB
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Ideas, Technology
              <span className="block text-cyan-300">
                & Creativity.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Explore practical guides, AI tools, technology,
              programming tutorials and creative ideas to help
              you learn, grow and create.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <a
                href="#latest-blogs"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
              >
                Explore Articles →
              </a>

              <Link
                href="/"
                className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Back to Home
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ======================================
          BLOG INTRO
      ====================================== */}

      <section className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8">

        <div className="text-center">

          <p className="text-sm font-semibold uppercase tracking-[3px] text-blue-600">
            OUR KNOWLEDGE HUB
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Explore Our Latest Blogs
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
            Discover useful articles covering artificial
            intelligence, software development, digital skills,
            design and technology.
          </p>

        </div>

      </section>

      {/* ======================================
          SEARCH AND CATEGORY FILTER
      ====================================== */}

      <section
        id="latest-blogs"
        className="mx-auto max-w-7xl px-5 py-8 md:px-8"
      >

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          {/* SEARCH */}

          <div className="relative w-full md:max-w-md">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
              ⌕
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

          </div>

          {/* CATEGORY FILTER */}

          <div className="flex flex-wrap gap-2">

            {categories.map((category) => (

              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-600"
                }`}
              >
                {category}
              </button>

            ))}

          </div>

        </div>

      </section>

      {/* ======================================
          BLOG CONTENT
      ====================================== */}

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">

        {/* LOADING */}

        {loading && (

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {[1, 2, 3].map((item) => (

              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >

                <div className="h-56 bg-slate-200" />

                <div className="space-y-4 p-6">

                  <div className="h-4 w-24 rounded bg-slate-200" />

                  <div className="h-6 w-full rounded bg-slate-200" />

                  <div className="h-4 w-full rounded bg-slate-200" />

                  <div className="h-4 w-2/3 rounded bg-slate-200" />

                </div>

              </div>

            ))}

          </div>

        )}

        {/* ERROR */}

        {!loading && error && (

          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

            <p className="font-semibold text-red-700">
              Unable to load articles
            </p>

            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
            >
              Try Again
            </button>

          </div>

        )}

        {/* EMPTY STATE */}

        {!loading && !error && filteredBlogs.length === 0 && (

          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-20 text-center">

            <div className="text-5xl">📚</div>

            <h3 className="mt-5 text-2xl font-bold text-slate-800">
              {blogs.length === 0
                ? "No published articles yet"
                : "No articles found"}
            </h3>

            <p className="mt-3 text-slate-500">
              {blogs.length === 0
                ? "Our latest articles will appear here soon."
                : "Try another search term or category."}
            </p>

            {search && (

              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-5 font-semibold text-blue-600 hover:underline"
              >
                Clear Search
              </button>

            )}

          </div>

        )}

        {/* FEATURED ARTICLE */}

        {!loading && !error && featuredBlog && (

          <div className="mb-12">

            <p className="mb-5 text-sm font-bold uppercase tracking-[3px] text-slate-500">
              Featured Article
            </p>

            <Link
              href={`/blog/${encodeURIComponent(featuredBlog.slug)}`}
              className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:grid-cols-2"
            >

              <div className="relative min-h-[260px] overflow-hidden bg-slate-100 md:min-h-[380px]">

                {getImage(featuredBlog) ? (

                  <img
                    src={getImage(featuredBlog)!}
                    alt={featuredBlog.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                ) : (

                  <div className="flex h-full min-h-[260px] items-center justify-center text-6xl">
                    📝
                  </div>

                )}

              </div>

              <div className="flex flex-col justify-center p-7 md:p-12">

                <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                  {featuredBlog.category || "Article"}
                </span>

                <h2 className="mt-5 text-2xl font-bold leading-tight text-slate-900 transition group-hover:text-blue-600 md:text-4xl">
                  {featuredBlog.title}
                </h2>

                <p className="mt-5 line-clamp-4 leading-8 text-slate-500">
                  {featuredBlog.excerpt || "Explore this article from Mayi's Creative Hub."}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">

                  <span>
                    {formatDate(featuredBlog)}
                  </span>

                  <span>•</span>

                  <span>
                    {featuredBlog.author || "Mayi's Creative Hub"}
                  </span>

                </div>

                <span className="mt-8 font-bold text-blue-600">
                  Read Full Article →
                </span>

              </div>

            </Link>

          </div>

        )}

        {/* ALL ARTICLES */}

        {!loading && !error && filteredBlogs.length > 1 && (

          <div>

            <div className="mb-7 flex items-center justify-between">

              <h2 className="text-2xl font-bold text-slate-900">
                More Articles
              </h2>

              <span className="text-sm text-slate-500">
                {filteredBlogs.length - 1} articles
              </span>

            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

              {filteredBlogs.slice(1).map((blog) => (

                <article
                  key={blog._id || blog.slug}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  <Link
                    href={`/blog/${encodeURIComponent(blog.slug)}`}
                  >

                    {/* IMAGE */}

                    <div className="relative h-56 overflow-hidden bg-slate-100">

                      {getImage(blog) ? (

                        <img
                          src={getImage(blog)!}
                          alt={blog.title}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />

                      ) : (

                        <div className="flex h-full items-center justify-center text-5xl">
                          📝
                        </div>

                      )}

                    </div>

                    {/* CONTENT */}

                    <div className="p-6">

                      <div className="flex items-center justify-between gap-3">

                        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                          {blog.category || "General"}
                        </span>

                        <span className="text-xs text-slate-400">
                          {formatDate(blog)}
                        </span>

                      </div>

                      <h3 className="mt-5 line-clamp-2 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-blue-600">
                        {blog.title}
                      </h3>

                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
                        {blog.excerpt || "Read this article to explore more."}
                      </p>

                      <div className="mt-6 border-t border-slate-100 pt-5">

                        <span className="font-semibold text-blue-600">
                          Read More →
                        </span>

                      </div>

                    </div>

                  </Link>

                </article>

              ))}

            </div>

          </div>

        )}

      </section>

      {/* ======================================
          NEWSLETTER / CTA
      ====================================== */}

      <section className="bg-[#071B35] px-5 py-16 text-center text-white">

        <div className="mx-auto max-w-3xl">

          <p className="text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
            KEEP LEARNING
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Learn. Create. Grow.
          </h2>

          <p className="mt-5 leading-8 text-slate-300">
            Explore technology, artificial intelligence,
            digital skills and creative possibilities with
            Mayi's Creative Hub.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            Explore Mayi's Creative Hub →
          </Link>

        </div>

      </section>

    </main>
  );
}
