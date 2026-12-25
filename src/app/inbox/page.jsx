import React from "react";
import KeyForm from "@/components/KeyForm";
import prisma from "@/lib/prismaClient";
import { isOwner } from "@/lib/session";

export const metadata = { title: "Inbox", robots: { index: false, follow: false } };

const time = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

const InboxPage = async () => {
  if (!(await isOwner())) return <KeyForm title="Inbox" />;
  const messages = await prisma.message.findMany({ orderBy: { id: "desc" }, take: 200 });

  return (
    <div className="min-h-screen max-w-2xl mx-auto px-4 pt-32 pb-24">
      <h1 className="text-4xl font-serif">Inbox</h1>
      {messages.length === 0 && <p className="mt-8 text-black/60 dark:text-white/60">No messages yet.</p>}
      <ul className="mt-8 space-y-4">
        {messages.map(({ id, email, message, created_at }) => (
          <li key={id} className="rounded-2xl border border-black/20 dark:border-white/20 p-5">
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <a href={`mailto:${encodeURIComponent(email)}`} className="font-medium underline underline-offset-4 break-all">
                {email}
              </a>
              <time dateTime={created_at.toISOString()} className="text-black/50 dark:text-white/50">
                {time.format(created_at)}
              </time>
            </div>
            <p className="mt-3 whitespace-pre-wrap break-words">{message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InboxPage;
