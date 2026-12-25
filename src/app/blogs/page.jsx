import Link from "next/link";
import React from "react";
import { ArrowRight, PenLine } from "lucide-react";
import BlogMeta, { Tags } from "@/components/BlogMeta";
import prisma from "@/lib/prismaClient";

export const metadata = {
  title: "Blogs",
  description: "Notes by Tushar Kumar on AI, software and building things.",
};

// Built once and served as static HTML; publishing a post refreshes it.
const BlogsPage = async () => {
  const posts = await prisma.blog.findMany({ orderBy: [{ created_at: "desc" }, { id: "desc" }] });

  return (
    <div className="min-h-screen max-w-3xl mx-auto px-4 pt-32 pb-24">
      <header className="rise flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-5xl font-serif">Blogs</h1>
          <p className="mt-4 text-lg text-black/60 dark:text-white/60">Notes on AI, software and building things.</p>
        </div>
        <Link
          href="/blogs/new"
          prefetch={false}
          className="inline-flex items-center gap-2 rounded-full border border-black/20 dark:border-white/20 px-4 py-2 text-sm hover:border-black dark:hover:border-white transition-colors"
        >
          <PenLine className="size-4" />
          Write
        </Link>
      </header>

      {posts.length === 0 && <p className="mt-16 text-black/60 dark:text-white/60">No posts yet.</p>}

      <div className="mt-12 space-y-6">
        {posts.map((post) => (
          <article key={post.id} className="reveal">
            <div className="spotlight group relative rounded-2xl border border-black/20 dark:border-white/20 p-5 md:p-8 hover:border-black dark:hover:border-white hover:-translate-y-1 transition-all duration-300">
              <BlogMeta post={post} />
              <h2 className="mt-3 text-2xl md:text-3xl font-bold text-balance">
                <Link href={`/blogs/${post.slug}`} className="after:absolute after:inset-0 after:z-10">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 text-black/70 dark:text-white/70 leading-relaxed">{post.description}</p>
              <div className="mt-5 flex items-center justify-between gap-4">
                <Tags tags={post.tags} />
                <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;
