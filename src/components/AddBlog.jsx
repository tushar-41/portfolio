"use client";
import React, { useState } from "react";
import { toast } from "sonner";

const AddBlog = ({ setBlogState }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    content: "",
    links: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const addBlog = async (data) => {
    if (!data) return;

    try {
      const result = await fetch("/api/add", {
        method: "POST",
        body: JSON.stringify({
          title: data.title,
          description: data.description,
          content: data.content,
        }),
      });

      const response = await result.json();
      if (response.ok) {
        setLoading(false);
        toast.success("Blog created successfull", {
          duration: 2000,
        });
        setBlogState(false);
      }
    } catch (error) {
      toast.error(error.message, {
        duration: 2000,
      });
    }
  };

  function handleSubmit(e) {
    setLoading(true);
    e.preventDefault();
    addBlog(form);
  }

  return (
    <div className="flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-black border border-gray-800 rounded-lg shadow-2xl p-6">
        <h1 className="text-2xl font-bold text-white mb-1">Add a New Blog</h1>
        <p className="text-gray-400 text-sm mb-6">
          Share your thoughts with the world
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter your blog title"
              className="w-full px-3 py-2 bg-transparent border border-gray-700 rounded text-white placeholder-gray-500 focus:ring-1 focus:ring-white focus:border-white outline-none transition text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Description
            </label>
            <input
              id="description"
              name="description"
              type="text"
              value={form.description}
              onChange={handleChange}
              placeholder="Brief description of your blog"
              className="w-full px-3 py-2 bg-transparent border border-gray-700 rounded text-white placeholder-gray-500 focus:ring-1 focus:ring-white focus:border-white outline-none transition text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="content"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Content
            </label>
            <textarea
              id="content"
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your blog content here..."
              rows={3}
              className="w-full px-3 py-2 bg-transparent border border-gray-700 rounded text-white placeholder-gray-500 focus:ring-1 focus:ring-white focus:border-white outline-none transition resize-none text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="links"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Links
            </label>
            <input
              id="links"
              name="links"
              type="text"
              value={form.links}
              onChange={handleChange}
              placeholder="Add relevant links"
              className="w-full px-3 py-2 bg-transparent border border-gray-700 rounded text-white placeholder-gray-500 focus:ring-1 focus:ring-white focus:border-white outline-none transition text-sm"
            />
          </div>

          <button
            type="submit"
            className={`w-full bg-white hover:bg-gray-200 text-black font-medium py-2 px-6 rounded transition duration-200 text-sm mt-2 ${loading ? "animate-pulse duration-500 transition-all" : ""} `}
          >
            {loading ? "Publishing blog ..." : "Publish blog"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBlog;
