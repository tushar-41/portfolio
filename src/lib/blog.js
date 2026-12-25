export const LIMITS = { title: 120, description: 240, content: 50000, tags: 5, tag: 30 };

export const readingMinutes = (content) =>
  Math.max(1, Math.round(content.trim().split(/\s+/).length / 200));

export const formatDate = (date) =>
  new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(new Date(date));

export const parseTags = (text) =>
  [...new Set(text.split(",").map((tag) => tag.trim()).filter(Boolean))].slice(0, LIMITS.tags);

export const slugify = (title) =>
  title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replace(/^-+|-+$/g, "") || "post";
