"use client";
import { Github, Linkedin, Mail, Send, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

const field =
  "w-full rounded-2xl border-2 border-black/20 dark:border-white/20 bg-white/50 dark:bg-black/30 px-6 py-4 text-base md:text-sm outline-none transition-colors duration-300 focus:border-black dark:focus:border-white placeholder:text-black/50 dark:placeholder:text-white/50";

const Contact = () => {
  const [status, setStatus] = useState({ state: "idle", text: "" });
  const sending = status.state === "sending";

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending", text: "" });
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (data.ok) {
        form.reset();
        setStatus({ state: "sent", text: "Thanks! Your message has been sent." });
      } else {
        setStatus({ state: "error", text: data.message });
      }
    } catch {
      setStatus({ state: "error", text: "Could not send. Check your connection and try again." });
    }
  }

  return (
    <div className="min-h-[60vh] w-full bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 mt-5 rounded-2xl p-5 md:p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold dark:text-white  mb-2 bg-gradient-to-r from-black to-black/60 dark:from-white dark:to-white/60 bg-clip-text text-transparent">
          Let's Connect
        </h2>
        <p className="text-sm text-black/60 dark:text-white/60">
          Drop me a message or reach out through social media
        </p>
      </div>

      {/* Message Input Section */}
      <div className="mb-10">
        <h3 className="text-lg font-medium dark:text-white text-black mb-4">
          Say Hello!
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            aria-label="Your email"
            placeholder="Your email, so I can reply"
            className={field}
          />
          <textarea
            name="message"
            required
            maxLength={2000}
            rows={4}
            aria-label="Message"
            placeholder="Write a message to connect..."
            className={`${field} resize-y`}
          />
          {/* Hidden from people; bots fill it in and get ignored. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div className="flex flex-wrap items-center gap-4">
            <button
              disabled={sending}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black dark:bg-white text-white dark:text-black text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              <Send className="size-4" />
              {sending ? "Sending..." : "Send message"}
            </button>
            <p
              role="status"
              className={`text-sm ${status.state === "error" ? "text-red-600 dark:text-red-400" : "text-green-700 dark:text-green-400"}`}
            >
              {status.text}
            </p>
          </div>
        </form>
      </div>

      {/* Socials Grid Section */}
      <div>
        <h3 className="text-lg font-medium dark:text-white text-black mb-4">
          Connect with Me
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <Link
                key={social.name}
                href={social.slug}
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight group relative overflow-hidden bg-white/50 dark:bg-white/5 border border-black/20 dark:border-white/20 rounded-xl p-4 md:p-6 transition-all duration-300 hover:border-black dark:hover:border-white hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex flex-col items-center justify-center gap-3">
                  <div className="p-3 rounded-full bg-black/5 dark:bg-white/5 group-hover:bg-black dark:group-hover:bg-white transition-all duration-300">
                    <Icon className="size-6 text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-300" />
                  </div>
                  <span className="text-sm font-medium text-black/80 dark:text-white/80 group-hover:text-black dark:group-hover:text-white transition-colors duration-300">
                    {social.name}
                  </span>
                </div>
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/0 to-black/0 dark:from-white/0 dark:to-white/0 group-hover:from-black/5 group-hover:to-black/10 dark:group-hover:from-white/5 dark:group-hover:to-white/10 transition-all duration-300 rounded-xl" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Optional: Email CTA */}
      <div className="mt-8 p-4 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl">
        <p className="text-sm text-center text-black/60 dark:text-white/60">
          Prefer email?{" "}
          <a
            href="https://mail.google.com/mail/u/0/?fs=1&to=tusharkmr4126@gmail.com&tf=cm"
            className="font-medium text-black dark:text-white underline underline-offset-2 hover:no-underline transition-all"
          >
            tusharkmr4126@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default Contact;

const socials = [
  {
    name: "GitHub",
    icon: Github,
    slug: "https://github.com/tushar-41",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    slug: "https://linkedin.com/in/tushar46",
  },
  {
    name: "Email",
    icon: Mail,
    slug: "https://mail.google.com/mail/u/0/?fs=1&to=tusharkmr4126@gmail.com&tf=cm",
  },
  {
    name: "X",
    icon: X,
    slug: "https://x.com/tushar__46",
  },
];
