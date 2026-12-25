import React from "react";
import { formatDate, readingMinutes } from "@/lib/blog";

const BlogMeta = ({ post }) => (
  <p className="text-sm text-black/50 dark:text-white/50">
    <time dateTime={new Date(post.created_at).toISOString()}>{formatDate(post.created_at)}</time>
    {`, ${readingMinutes(post.content)} min read`}
  </p>
);

export const Tags = ({ tags }) => (
  <ul className="flex flex-wrap gap-2">
    {tags.map((tag) => (
      <li key={tag} className="rounded-full border border-black/20 dark:border-white/20 px-3 py-1 text-xs text-black/70 dark:text-white/70">
        {tag}
      </li>
    ))}
  </ul>
);

export default BlogMeta;
