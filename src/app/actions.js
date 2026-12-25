"use server";

import { revalidatePath } from "next/cache";
import { LIMITS, parseTags, slugify } from "@/lib/blog";
import prisma from "@/lib/prismaClient";
import { isOwner, isValidKey, startSession } from "@/lib/session";

export async function signIn(_previous, formData) {
  if (!isValidKey(String(formData.get("key") ?? ""))) {
    await new Promise((resolve) => setTimeout(resolve, 800)); // slows down guessing
    return { error: "That key is not right." };
  }
  await startSession();
  return { error: "" };
}

export async function publishBlog(input) {
  if (!(await isOwner())) return { error: "Your sign-in has expired. Reload the page; your draft is saved." };

  const text = (name) => String(input?.[name] ?? "").trim();
  const post = { title: text("title"), description: text("description"), content: text("content") };
  for (const [name, value] of Object.entries(post)) {
    if (!value) return { error: `Please add a ${name === "content" ? "post body" : name}.` };
    if (value.length > LIMITS[name]) return { error: `The ${name} is too long (max ${LIMITS[name]} characters).` };
  }
  const tags = parseTags(text("tags"));
  if (tags.some((tag) => tag.length > LIMITS.tag)) return { error: `Keep each tag under ${LIMITS.tag} characters.` };

  // "new" is the editor's own address.
  const base = slugify(post.title);
  const unique = `${base}-${Date.now().toString(36)}`;
  for (const slug of base === "new" ? [unique] : [base, unique]) {
    try {
      await prisma.blog.create({ data: { ...post, tags, slug } });
      revalidatePath("/blogs");
      revalidatePath("/blogs/[slug]", "page");
      return { slug };
    } catch (error) {
      if (error?.code === "P2002") continue; // slug taken
      console.error("Could not publish:", error);
      break;
    }
  }
  return { error: "Could not publish. Your draft is saved, so please try again." };
}
