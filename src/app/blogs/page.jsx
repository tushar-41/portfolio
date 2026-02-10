"use client";

import AddBlog from "@/components/AddBlog";
import { Button } from "@/components/ui/button";
import { Link, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function Page() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAddBlogModal, setShowAddBlogModal] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  // Fetch blogs
  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();
        setBlogs(data);
      } catch {
        setError("Failed to load blogs");
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  // Handle authentication
  async function handleAuth(e) {
    if (e.key !== "Enter") return;

    setAuthLoading(true);

    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ encryptkey: e.target.value }),
    });

    const data = await res.json();
    setAuthLoading(false);

    if (data.ok) {
      toast.success("Authenticated", { duration: 2000 });
      setShowAuthModal(false);
      setShowAddBlogModal(true);
    } else {
      toast.error("Invalid encryption key", { duration: 2000 });
    }
  }

  return (
    <div className="min-h-screen max-w-3xl mx-auto px-4">
      {/* Header */}
      <div className="flex justify-between items-center mt-24 mb-8">
        <h1 className="text-3xl font-medium">All Blogs</h1>
        <Button onClick={() => setShowAuthModal(true)}>
          Add <Plus size={14} />
        </Button>
      </div>

      {/* Blog list */}
      {loading && (
        <p className="text-center text-sm text-neutral-500">Loading blogs...</p>
      )}

      {error && <p className="text-center text-sm text-red-500">{error}</p>}

      {!loading && !error && blogs.length === 0 && (
        <p className="text-center text-sm text-neutral-500">No blogs yet</p>
      )}

      {!loading &&
        !error &&
        blogs.map((blog) => (
          <article
            key={blog.id}
            className="relative border rounded-xl p-6 mb-6 group"
          >
            <h2 className="text-xl font-medium mb-2">{blog.title}</h2>
            <p className="text-sm text-neutral-600">{blog.description}</p>
            <p className="absolute inset-0 z-20 text-xl bg-black/30 backdrop-blur-2xl group-hover:block hidden dark:text-white text-black transition-all duration-300 border border-white rounded-lg p-2 overflow-hidden self-start">
              {blog?.content}
            </p>
          </article>
        ))}

      {/* AUTH MODAL */}
      {showAuthModal && (
        <div
          className="fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center"
          onClick={() => setShowAuthModal(false)}
        >
          <div
            className="border rounded-lg p-4 flex gap-3 items-center bg-white dark:bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            {authLoading ? (
              <span className="text-sm animate-pulse">Authenticating...</span>
            ) : (
              <input
                placeholder="Enter encryption key"
                onKeyDown={handleAuth}
                className="text-sm outline-none"
              />
            )}
            <button onClick={() => setShowAuthModal(false)}>
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* ADD BLOG MODAL */}
      {showAddBlogModal && (
        <div
          className="fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center"
          onClick={() => setShowAddBlogModal(false)}
        >
          <div
            className="relative bg-white dark:bg-black border rounded-xl p-6 w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              className="absolute top-3 right-3"
              onClick={() => setShowAddBlogModal(false)}
            >
              <X size={16} />
            </button>

            {/* AddBlog component */}
            <AddBlog setBlogState={setShowAddBlogModal} />
          </div>
        </div>
      )}
    </div>
  );
}
