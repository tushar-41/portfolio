"use client";

import React from "react";

const BlogsError = ({ reset }) => (
  <div className="min-h-screen max-w-3xl mx-auto px-4 pt-40 text-center">
    <h1 className="text-3xl font-serif">The blog could not load</h1>
    <button onClick={reset} className="mt-6 rounded-full bg-black dark:bg-white px-6 py-3 text-white dark:text-black">
      Try again
    </button>
  </div>
);

export default BlogsError;
