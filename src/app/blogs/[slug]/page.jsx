import Link from "next/link";
import { notFound } from "next/navigation";
import React, { cache } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BlogMeta, { Tags } from "@/components/BlogMeta";
import Markdown from "@/components/Markdown";
import prisma from "@/lib/prismaClient";

const getPost = cache((slug) => prisma.blog.findUnique({ where: { slug } }));

export const generateStaticParams = () => prisma.blog.findMany({ select: { slug: true } });

export async function generateMetadata({ params }) {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: "article", title: post.title, description: post.description },
  };
}

const BlogPage = async ({ params }) => {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const other =
    (await prisma.blog.findFirst({ where: { id: { lt: post.id } }, orderBy: { id: "desc" } })) ??
    (await prisma.blog.findFirst({ where: { id: { gt: post.id } }, orderBy: { id: "desc" } }));

  return (
    <article className="min-h-screen max-w-2xl mx-auto px-4 pt-28 pb-24">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-sm text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="size-4" />
        All blogs
      </Link>
      <header className="rise mt-8 mb-10 space-y-5 border-b border-black/10 dark:border-white/10 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">{post.title}</h1>
        <p className="text-lg text-black/60 dark:text-white/60 leading-relaxed">{post.description}</p>
        <BlogMeta post={post} />
        <Tags tags={post.tags} />
      </header>

      <Markdown>{post.content}</Markdown>

      {other && (
        <Link
          href={`/blogs/${other.slug}`}
          className="spotlight group relative mt-16 flex items-center justify-between gap-4 rounded-2xl border border-black/20 dark:border-white/20 p-6 hover:border-black dark:hover:border-white transition-colors"
        >
          <span>
            <span className="block text-sm text-black/50 dark:text-white/50">Read next</span>
            <span className="mt-1 block text-xl font-bold">{other.title}</span>
          </span>
          <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </article>
  );
};

export default BlogPage;
