"use client";
import { Github, Linkedin, Mail, Send, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

const Contact = () => {
  const [inputVal, setInputval] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSend = () => {
    if (inputVal.trim()) {
      //add send logic later store in db to persist and show on the webpage
      console.log("Message:", inputVal);
      setInputval("");
    }
  };

  return (
    <div className="min-h-[60vh] max-w-3xl   bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 mt-5 rounded-2xl p-6 backdrop-blur-sm">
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
        <div className="relative">
          <input
            className={`bg-white/50 dark:bg-black/30 outline-none text-sm border-2 rounded-2xl px-6 py-4 w-full transition-all duration-300 placeholder:text-black/40 dark:placeholder:text-white/40 ${
              isFocused
                ? "border-black dark:border-white shadow-lg"
                : "border-black/20 dark:border-white/20"
            }`}
            placeholder="Write a message to connect..."
            value={inputVal}
            onChange={(e) => setInputval(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            disabled={!inputVal.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black dark:bg-white text-white dark:text-black transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Send className="size-4" />
          </button>
        </div>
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
                className="group relative overflow-hidden bg-white/50 dark:bg-white/5 border border-black/20 dark:border-white/20 rounded-xl p-6 transition-all duration-300 hover:border-black dark:hover:border-white hover:shadow-xl hover:-translate-y-1"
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
