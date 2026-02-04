"use client";
import { Button } from "@/components/ui/button";
import { ArrowDownWideNarrow, Plus } from "lucide-react";
import React, { useEffect, useState, useCallback, useMemo } from "react";

const Page = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      const allBlogs = await fetch(
        "https://tushar-portfolio-dev.vercel.app/api/blogs",
        {
          method: "GET",
          cache: "force-cache",
        },
      );

      if (!allBlogs.ok) {
        throw new Error("Failed to fetch blogs");
      }

      const response = await allBlogs.json();
      setBlogs(response);
      setError(null);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const blogsList = useMemo(() => {
    return blogs.map((data, index) => (
      <Card
        key={data.id || index}
        title={data.title}
        description={data.description}
        maxLength={data.maxLength}
        created_at={data.created_at}
      />
    ));
  }, [blogs]);

  // if (openModal) {
  //   return;
  // }

  return (
    <div className="min-h-screen max-w-3xl mx-auto px-4">
      <div className="flex justify-between mt-28">
        <h1 className="text-3xl font-medium tracking-tight  ml-2 mb-5">
          All Blogs
        </h1>
        <div>
          <Button
            className={
              "flex gap-2 text-md hover:scale-105 hover:cursor-pointer transition-all duration-300"
            }
            onClick={() => setOpenModal((prev) => !prev)}
          >
            Add <Plus size={4} />
          </Button>
        </div>
      </div>

      <main>
        {loading && (
          <div className="text-center py-20 text-sm text-neutral-500">
            Loading blogs…
          </div>
        )}

        {error && <div className="text-sm text-red-600 py-10">{error}</div>}

        {!loading && !error && blogs.length === 0 && (
          <div className="text-center py-20 text-sm text-neutral-500">
            No blogs yet
          </div>
        )}

        {!loading && !error && blogs.length > 0 && (
          <div className="flex flex-col items-center gap-10">
            {blogsList}
            {openModal && (
              <div className="fixed inset-0 z-50 bg-transparent backdrop-blur-lg p-4 border rounded-sm flex items-center justify-center">
                <div className="flex gap-2 items-center justify-center h-auto w-auto p-2 border border-white/30 rounded-lg">
                  <h2 className="text-sm mb-2 mt-2">ALERT!!</h2>
                  <input
                    placeholder="Enter the encrypted pass"
                    className="text-[12px] border border-white/30 rounded-sm p-2 placeholder:bg-transparent border-none outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Page;

const Card = React.memo(({ title, description, maxLength, created_at }) => {
  const formattedDate = useMemo(() => {
    if (!created_at) return "";
    try {
      return new Date(created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return created_at;
    }
  }, [created_at]);

  return (
    <article className="w-full max-w-4xl bg-transparent border border-neutral-200 rounded-xl p-6 transition-all duration-300 hover:border-neutral-400 mb-2">
      <h2 className="text-xl font-medium text-black dark:text-white mb-2 line-clamp-2">
        {title || "Untitled"}
      </h2>

      <p className="text-sm text-black dark:text-white leading-relaxed line-clamp-3">
        {description || "No description available"}
      </p>

      <div className="flex items-center gap-6 text-xs text-black dark:text-white mt-4">
        <span>{maxLength || 0} min read</span>
        {formattedDate && <span>{formattedDate}</span>}
      </div>

      <button className="mt-5 text-sm font-medium text-black dark:text-white hover:underline underline-offset-4">
        Read more →
      </button>
    </article>
  );
});

Card.displayName = "Card";
