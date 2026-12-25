"use client";

import React, { useDeferredValue, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bold, Code, Heading2, Italic, Link2, List, Quote } from "lucide-react";
import { publishBlog } from "@/app/actions";
import { LIMITS, parseTags, readingMinutes } from "@/lib/blog";
import { cn } from "@/lib/utils";
import Markdown from "./Markdown";

const EMPTY = { title: "", description: "", tags: "", content: "" };
const DRAFT = "blog-draft";

// "wrap" goes around the selection, "line" goes in front of every selected line.
const tools = [
  { label: "Heading", icon: Heading2, line: "## " },
  { label: "Bold", icon: Bold, wrap: ["**", "**"], key: "b" },
  { label: "Italic", icon: Italic, wrap: ["*", "*"], key: "i" },
  { label: "Link", icon: Link2, wrap: ["[", "](https://)"], key: "k" },
  { label: "List", icon: List, line: "- " },
  { label: "Quote", icon: Quote, line: "> " },
  { label: "Code", icon: Code, wrap: ["`", "`"] },
];

const BlogEditor = () => {
  const router = useRouter();
  const bodyRef = useRef(null);
  const [post, setPost] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState(false); // small screens show one side at a time
  const [status, setStatus] = useState({ busy: false, error: "" });
  const content = useDeferredValue(post.content);
  const words = post.content.trim() ? post.content.trim().split(/\s+/).length : 0;

  useEffect(() => {
    try {
      setPost({ ...EMPTY, ...JSON.parse(localStorage.getItem(DRAFT)) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT, JSON.stringify(post));
      } catch {}
    }, 400);
    return () => clearTimeout(timer);
  }, [post, ready]);

  const change = (e) => setPost((old) => ({ ...old, [e.target.name]: e.target.value }));

  const format = ({ wrap, line }) => {
    const box = bodyRef.current;
    box.focus();
    let { selectionStart: start, selectionEnd: end } = box;
    if (line) start = box.value.lastIndexOf("\n", start - 1) + 1;
    const selected = box.value.slice(start, end);
    const text = line
      ? selected.split("\n").map((row) => line + row).join("\n")
      : wrap[0] + selected + wrap[1];
    box.setSelectionRange(start, end);
    // execCommand keeps Ctrl+Z working, which setting the value does not.
    if (!document.execCommand("insertText", false, text)) {
      box.setRangeText(text, start, end, "end");
      change({ target: box });
    }
    if (wrap) box.setSelectionRange(start + wrap[0].length, start + wrap[0].length + selected.length);
  };

  const shortcuts = (e) => {
    const tool = (e.ctrlKey || e.metaKey) && !e.altKey && tools.find(({ key }) => key === e.key.toLowerCase());
    if (!tool) return;
    e.preventDefault();
    format(tool);
  };

  async function publish(e) {
    e.preventDefault();
    setStatus({ busy: true, error: "" });
    try {
      const result = await publishBlog(post);
      if (result.error) return setStatus({ busy: false, error: result.error });
      setReady(false); // stop autosave from bringing the draft back
      try {
        localStorage.removeItem(DRAFT);
      } catch {}
      router.push(`/blogs/${result.slug}`);
    } catch {
      setStatus({ busy: false, error: "Could not publish. Your draft is saved, so please try again." });
    }
  }

  const input = "w-full bg-transparent outline-none placeholder:text-black/40 dark:placeholder:text-white/40";

  return (
    <form onSubmit={publish} className="min-h-screen max-w-6xl mx-auto px-4 pt-28 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-black/50 dark:text-white/50">
          {words} words, {readingMinutes(post.content)} min read. Draft saves in this browser.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            aria-pressed={preview}
            onClick={() => setPreview((on) => !on)}
            className="lg:hidden rounded-full border border-black/20 dark:border-white/20 px-4 py-2 text-sm"
          >
            {preview ? "Edit" : "Preview"}
          </button>
          <button
            disabled={status.busy || !ready}
            className="rounded-full bg-black dark:bg-white px-5 py-2 text-sm font-medium text-white dark:text-black disabled:opacity-50"
          >
            {status.busy ? "Publishing..." : "Publish"}
          </button>
        </div>
      </div>
      {status.error && <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{status.error}</p>}

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className={cn("min-w-0", preview && "hidden lg:block")}>
          <input name="title" value={post.title} onChange={change} maxLength={LIMITS.title} aria-label="Title" placeholder="Title" className={cn(input, "text-4xl font-bold")} />
          <input name="description" value={post.description} onChange={change} maxLength={LIMITS.description} aria-label="Short description" placeholder="One or two sentences that sum it up" className={cn(input, "mt-4 text-lg")} />
          <input name="tags" value={post.tags} onChange={change} aria-label="Tags" placeholder={`Tags, separated by commas (up to ${LIMITS.tags})`} className={cn(input, "mt-3 text-base md:text-sm")} />

          <div className="mt-6 rounded-2xl border border-black/20 dark:border-white/20 focus-within:border-black dark:focus-within:border-white transition-colors">
            <div className="flex flex-wrap gap-1 border-b border-black/10 dark:border-white/10 p-2">
              {tools.map((tool) => (
                <button
                  key={tool.label}
                  type="button"
                  title={tool.key ? `${tool.label} (Ctrl+${tool.key.toUpperCase()})` : tool.label}
                  aria-label={tool.label}
                  onClick={() => format(tool)}
                  className="rounded-lg p-2.5 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <tool.icon className="size-4" />
                </button>
              ))}
            </div>
            <textarea
              ref={bodyRef}
              name="content"
              value={post.content}
              onChange={change}
              onKeyDown={shortcuts}
              maxLength={LIMITS.content}
              aria-label="Post body, in Markdown"
              placeholder="Write your post. Markdown works here."
              className={cn(input, "block min-h-[55vh] resize-y p-4 text-base leading-relaxed")}
            />
          </div>
        </div>

        <div className={cn("min-w-0 lg:block lg:border-l lg:border-black/10 lg:dark:border-white/10 lg:pl-10", !preview && "hidden")}>
          <h1 className="text-4xl font-bold break-words">{post.title || "Preview"}</h1>
          <p className="mt-4 mb-8 text-lg text-black/60 dark:text-white/60 break-words">
            {post.description || "Your post will appear here as you type."}
          </p>
          {parseTags(post.tags).length > 0 && (
            <p className="mb-8 text-sm text-black/50 dark:text-white/50">{parseTags(post.tags).join(", ")}</p>
          )}
          <Markdown>{content}</Markdown>
        </div>
      </div>
    </form>
  );
};

export default BlogEditor;
