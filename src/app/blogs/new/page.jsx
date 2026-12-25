import React from "react";
import BlogEditor from "@/components/BlogEditor";
import KeyForm from "@/components/KeyForm";
import { isOwner } from "@/lib/session";

export const metadata = { title: "Write a post", robots: { index: false, follow: false } };

const NewBlogPage = async () => ((await isOwner()) ? <BlogEditor /> : <KeyForm title="Write a post" />);

export default NewBlogPage;
