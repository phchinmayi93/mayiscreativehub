
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Blog {
  _id?: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  category?: string;
  author?: string;
  status?: string;
  tags?: string[];
  createdAt?: string;
  publishedAt?: string;
}

export default function BlogDetailPage() {
  const params = useParams();
  const slug = String(params.slug || "");

  const [blog, setBlog] = useState<Blog | null>(null);
  const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH BLOG
  // ==========================================

  useEffect(() => {
    if (!slug) return;

    let cancelled = false;

    async function fetchBlog() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/blogs?slug=${encodeURIComponent(slug)}`,
          { cache: "no-store" }
        );

        const result = await response.json();

        if (!response.ok || !result.success || !result.blog) {
          throw new Error(
            result.message || "Unable to load article."
          );
        }

        const selectedBlog: Blog = result.blog;

        if (cancelled) return;

        setBlog(selectedBlog);

        // Fetch related published articles
        const relatedResponse = await fetch("/api/blogs", {
          cache: "no-store",
        });

        if (relatedResponse.ok) {
          const relatedResult = await relatedResponse.json();

          const allBlogs: Blog[] = Array.isArray(relatedResult.blogs)
            ? relatedResult.blogs
            : [];

          const related = allBlogs
            .filter(
              (item) =>
                item.slug !== selectedBlog.slug &&
                item.category === selectedBlog.category
            )
            .slice(0, 3);

          if (!cancelled) {
            setRelatedBlogs(related);
          }
        }
      } catch (err) {
        console.error("Blog detail error:", err);

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load article."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBlog();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // ==========================================
  // DATE FORMAT
  // ==========================================

  function formatDate(value?: string) {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F7FC]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

          <p className="mt-4 text-sm font-medium text-slate-600">
            Loading article...
          </p>
        </div>
      </main>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error || !blog) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F7FC] px-5">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="text-5xl">📚</div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Article Not Found
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            {error || "This article is currently unavailable."}
          </p>

          <Link
            href="/blog"
            className="mt-7 inline-flex rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            ← Back to All Articles
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5F7FC] text-slate-900">

      {/* ======================================
          NAVBAR
      ====================================== */}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:px-8">

          <Link
            href="/"
            className="text-sm font-extrabold tracking-wider text-[#102D50] md:text-base"
          >
            MAYI'S CREATIVE HUB
          </Link>

          <Link
            href="/blog"
            className="text-xs font-semibold text-slate-600 transition hover:text-blue-600 md:text-sm"
          >
            ← All Articles
          </Link>

        </div>
      </header>

      {/* ======================================
          HERO SECTION
      ====================================== */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#123456] via-[#102B4D] to-[#07172F] px-5 py-14 text-white md:py-16">

        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">

          <div className="mb-5 text-xs font-medium text-slate-300">
            <Link href="/blog" className="hover:text-cyan-300">
              Blog
            </Link>

            <span className="mx-2">/</span>

            <span className="text-white">Articles</span>
          </div>

          <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            {blog.category || "General"}
          </span>

          <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
            {blog.title}
          </h1>

          {blog.excerpt && (
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 md:text-base md:leading-8">
              {blog.excerpt}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span>
              By {blog.author || "Mayi's Creative Hub"}
            </span>

            <span className="text-cyan-400">•</span>

            <span>
              {formatDate(blog.publishedAt || blog.createdAt)}
            </span>
          </div>

        </div>
      </section>

      {/* ======================================
          FEATURED IMAGE
          No white card or white background
      ====================================== */}

      {blog.featuredImage && (
        <section className="mx-auto mt-8 w-full max-w-4xl px-5 md:mt-10">

          <img
            src={blog.featuredImage}
            alt={blog.title}
            className="mx-auto block h-auto max-h-[500px] w-full rounded-xl object-contain object-center shadow-lg md:rounded-2xl"
          />

        </section>
      )}

      {/* ======================================
          ARTICLE CONTENT AND SIDEBAR
      ====================================== */}

      <section className="mx-auto max-w-6xl px-5 pb-16 pt-10 md:px-8 md:pt-12">

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-8">

          {/* ==================================
              MAIN ARTICLE
          ================================== */}

          <article className="min-w-0">

            <div
              className="
                blog-content
                min-w-0 overflow-hidden break-words
                rounded-xl border border-slate-200
                bg-white px-6 py-8 shadow-sm
                md:rounded-2xl md:px-10 md:py-10

                text-sm leading-7 text-slate-700

                [&_h1]:mb-5 [&_h1]:mt-9
                [&_h1]:text-2xl [&_h1]:font-extrabold
                [&_h1]:leading-tight [&_h1]:text-slate-900

                [&_h2]:mb-4 [&_h2]:mt-9
                [&_h2]:text-xl [&_h2]:font-bold
                [&_h2]:leading-snug [&_h2]:text-slate-900

                [&_h3]:mb-3 [&_h3]:mt-7
                [&_h3]:text-lg [&_h3]:font-bold
                [&_h3]:text-slate-800

                [&_p]:my-4

                [&_ul]:my-5 [&_ul]:list-disc
                [&_ul]:space-y-2 [&_ul]:pl-6

                [&_ol]:my-5 [&_ol]:list-decimal
                [&_ol]:space-y-2 [&_ol]:pl-6

                [&_li]:pl-1

                [&_strong]:font-bold
                [&_strong]:text-slate-900

                [&_a]:text-blue-600
                [&_a]:underline
                [&_a]:underline-offset-4

                [&_blockquote]:my-6
                [&_blockquote]:rounded-lg
                [&_blockquote]:border-l-4
                [&_blockquote]:border-blue-600
                [&_blockquote]:bg-blue-50
                [&_blockquote]:px-5
                [&_blockquote]:py-4

                [&_hr]:my-7
                [&_hr]:border-slate-200

                [&_img]:mx-auto
                [&_img]:block
                [&_img]:h-auto
                [&_img]:max-w-full
                [&_img]:rounded-lg

                [&_figure]:mx-auto
                [&_figure]:my-7
                [&_figure]:w-full
                [&_figure]:max-w-full

                [&_figure_img]:mx-auto
                [&_figure_img]:block
                [&_figure_img]:h-auto
                [&_figure_img]:max-w-full

                [&_figcaption]:mt-3
                [&_figcaption]:text-center
                [&_figcaption]:text-xs
                [&_figcaption]:italic
                [&_figcaption]:leading-6
                [&_figcaption]:text-slate-500

                [&_table]:my-6
                [&_table]:w-full
                [&_table]:border-collapse

                [&_th]:border
                [&_th]:border-slate-200
                [&_th]:bg-blue-50
                [&_th]:p-3
                [&_th]:text-left

                [&_td]:border
                [&_td]:border-slate-200
                [&_td]:p-3

                [&_pre]:my-6
                [&_pre]:overflow-x-auto
                [&_pre]:rounded-xl
                [&_pre]:bg-slate-900
                [&_pre]:p-4
                [&_pre]:text-xs
                [&_pre]:text-white

                [&_code]:rounded
                [&_code]:bg-slate-100
                [&_code]:px-1
                [&_code]:text-xs

                [&_pre_code]:bg-transparent
                [&_pre_code]:p-0
              "
              dangerouslySetInnerHTML={{
                __html:
                  blog.content ||
                  "<p>Article content is not available.</p>",
              }}
            />

            {/* ==================================
                TAGS
            ================================== */}

            {blog.tags && blog.tags.length > 0 && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <h3 className="mb-4 text-sm font-bold text-slate-900">
                  Related Tags
                </h3>

                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

              </div>
            )}

            <Link
              href="/blog"
              className="mt-7 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              ← Back to All Articles
            </Link>

          </article>

          {/* ==================================
              SIDEBAR
          ================================== */}

          <aside className="space-y-5 lg:sticky lg:top-24">

            {/* AUTHOR */}

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                ABOUT THE AUTHOR
              </p>

              <h3 className="mt-3 text-lg font-bold text-slate-900">
                {blog.author || "Mayi's Creative Hub"}
              </h3>

              <p className="mt-3 text-xs leading-6 text-slate-500">
                Sharing knowledge about artificial intelligence,
                technology, programming, digital skills and creativity.
              </p>

              <Link
                href="/"
                className="mt-4 inline-block text-xs font-semibold text-blue-600 hover:underline"
              >
                Explore Our Website →
              </Link>

            </div>

            {/* CATEGORY */}

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

              <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                ARTICLE CATEGORY
              </p>

              <h3 className="mt-3 text-base font-bold text-slate-900">
                {blog.category || "General"}
              </h3>

              <Link
                href="/blog"
                className="mt-4 inline-block text-xs font-semibold text-blue-600 hover:underline"
              >
                Browse Articles →
              </Link>

            </div>

            {/* PROMOTION */}

            <div className="rounded-xl bg-gradient-to-br from-[#071B35] to-[#102F55] p-5 text-white shadow-sm">

              <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                MAYI'S CREATIVE HUB
              </p>

              <h3 className="mt-4 text-xl font-extrabold">
                Learn. Create. Grow.
              </h3>

              <p className="mt-3 text-xs leading-6 text-slate-300">
                Explore technology, AI and creative learning resources.
              </p>

              <Link
                href="/blog"
                className="mt-5 inline-block text-xs font-bold text-cyan-300 transition hover:text-white"
              >
                Explore More Articles →
              </Link>

            </div>

          </aside>

        </div>
      </section>

      {/* ======================================
          RELATED ARTICLES
      ====================================== */}

      {relatedBlogs.length > 0 && (
        <section className="border-t border-slate-200 bg-white px-5 py-14 md:px-8">

          <div className="mx-auto max-w-6xl">

            <p className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              KEEP EXPLORING
            </p>

            <h2 className="mb-8 mt-3 text-2xl font-extrabold text-slate-900 md:text-3xl">
              Related Articles
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {relatedBlogs.map((item) => (
                <Link
                  key={item._id || item.slug}
                  href={`/blog/${encodeURIComponent(item.slug)}`}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="h-48 overflow-hidden bg-slate-100">

                    {item.featuredImage ? (
                      <img
                        src={item.featuredImage}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl">
                        📖
                      </div>
                    )}

                  </div>

                  <div className="p-5">

                    <p className="text-[10px] font-bold uppercase text-blue-600">
                      {item.category || "Article"}
                    </p>

                    <h3 className="mt-3 line-clamp-2 text-base font-bold text-slate-900 transition group-hover:text-blue-600">
                      {item.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-xs leading-6 text-slate-500">
                      {item.excerpt}
                    </p>

                    <span className="mt-4 inline-block text-xs font-bold text-blue-600">
                      Read More →
                    </span>

                  </div>
                </Link>
              ))}

            </div>
          </div>
        </section>
      )}

      {/* ======================================
          FOOTER
      ====================================== */}

      <footer className="bg-[#071B35] px-5 py-10 text-center text-white">

        <Link
          href="/"
          className="text-base font-extrabold tracking-wider"
        >
          MAYI'S CREATIVE HUB
        </Link>

        <p className="mt-3 text-xs text-slate-400">
          Learn. Create. Grow.
        </p>

        <div className="mt-5 flex justify-center gap-6 text-xs text-slate-300">

          <Link href="/" className="transition hover:text-cyan-300">
            Home
          </Link>

          <Link href="/blog" className="transition hover:text-cyan-300">
            Blogs
          </Link>

        </div>

        <p className="mt-6 text-[10px] text-slate-500">
          © {new Date().getFullYear()} Mayi's Creative Hub. All rights reserved.
        </p>

      </footer>

    </main>
  );
}
