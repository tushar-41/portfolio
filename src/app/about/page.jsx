"use client";

import React, { useEffect, useRef, useState } from "react";
import { Code2, Sparkles, Heart, Rocket } from "lucide-react";

const AboutPage = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const container = containerRef.current;
        const scrollTop = window.scrollY;
        const scrollHeight = container.scrollHeight - window.innerHeight;
        const progress = Math.min((scrollTop / scrollHeight) * 100, 100);
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-white dark:bg-black text-black dark:text-white"
    >
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <h1 className="text-5xl font-bold">About Me</h1>
          </div>
          <p className="text-xl text-black/60 dark:text-white/60 max-w-2xl">
            A developer's journey through code, creativity, and continuous
            learning.
          </p>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-4xl mx-auto px-6 pb-32 relative">
        {/* Vertical Line */}
        <div className="absolute left-14 top-10 bottom-0 w-px bg-black/10 dark:bg-white/10">
          <div
            className="w-full bg-black dark:bg-white transition-all duration-300 ease-out"
            style={{ height: `${scrollProgress}%` }}
          />
        </div>

        {/* Timeline Content */}
        <div className="space-y-16 relative">
          {/* Chapter 1: The Beginning */}
          <TimelineItem
            icon={<Sparkles className="size-5" />}
            title="The Beginning"
            date="Early 2024"
            content={
              <>
                <p className="text-black/70 dark:text-white/70 leading-relaxed mb-4">
                  It all started with curiosity. A simple "Hello World" on the
                  screen felt like magic. I remember staying up late, debugging
                  my first piece of code, frustrated yet fascinated by how a few
                  lines could create something interactive.
                </p>
                <p className="text-black/70 dark:text-white/70 leading-relaxed">
                  I dove into HTML and CSS first, building basic landing pages
                  that looked terrible but taught me everything about structure
                  and styling. Each project was a small victory, each bug a
                  lesson learned.
                </p>
              </>
            }
          />

          {/* Chapter 2: First Real Project */}
          <TimelineItem
            icon={<Rocket className="size-5 z-20" />}
            title="First Real Project"
            date="Mid 2024"
            content={
              <>
                <p className="text-black/70 dark:text-white/70 leading-relaxed mb-4">
                  JavaScript changed everything. Suddenly, my static pages could
                  respond, interact, and feel alive. I built my first project a
                  simple to do app but it felt monumental. For the first time, I
                  wasn't just following tutorials; I was creating something from
                  scratch.
                </p>
                <p className="text-black/70 dark:text-white/70 leading-relaxed">
                  The feeling of deploying it and sharing the link with friends?
                  Unforgettable. That's when I knew I wanted to do this
                  seriously.
                </p>
              </>
            }
          />

          {/* Chapter 3: Learning React */}
          <TimelineItem
            icon={<Code2 className="size-5" />}
            title="Diving into React"
            date="Late 2024"
            content={
              <>
                <p className="text-black/70 dark:text-white/70 leading-relaxed mb-4">
                  React felt overwhelming at first. Components, props, state,
                  hooks there was so much to learn. But I pushed through,
                  building small components, breaking things, and fixing them.
                  Slowly, it started to click.
                </p>
                <p className="text-black/70 dark:text-white/70 leading-relaxed">
                  I rebuilt my portfolio in React, then created a weather app, a
                  calculator, and a movie search tool. Each project taught me
                  something new about state management, API calls, and component
                  architecture.
                </p>
              </>
            }
          />

          {/* Chapter 4: Full Stack Journey */}
          <TimelineItem
            icon={<Heart className="size-5" />}
            title="Becoming Full Stack"
            date="Early 2025"
            content={
              <>
                <p className="text-black/70 dark:text-white/70 leading-relaxed mb-4">
                  I wanted to build complete applications, not just frontends.
                  So I learned Node.js, Express, and databases. MongoDB became
                  my friend, and I finally understood how the backend powers
                  everything we see.
                </p>
                <p className="text-black/70 dark:text-white/70 leading-relaxed mb-4">
                  I built WiseMoney, an expense tracking app with real-time
                  updates. Then came SmartCreate, an AI-powered CMS. Each
                  project pushed me further, teaching me about authentication,
                  APIs, deployment, and real-world problem-solving.
                </p>
                <p className="text-black/70 dark:text-white/70 leading-relaxed">
                  The journey wasn't easy. There were moments of doubt, bugs
                  that took days to fix, and features that didn't work as
                  planned. But every challenge made me a better developer.
                </p>
              </>
            }
          />

          {/* Chapter 5: Today */}
          <TimelineItem
            icon={<Sparkles className="size-5" />}
            title="Today & Beyond"
            date="Present"
            content={
              <>
                <p className="text-black/70 dark:text-white/70 leading-relaxed mb-4">
                  Now, I build with Next.js, work with modern tools like Convex
                  and Tailwind, and integrate AI into my projects. I've learned
                  that development isn't just about writing code it's about
                  solving problems, creating experiences, and never stopping
                  learning.
                </p>
                <p className="text-black/70 dark:text-white/70 leading-relaxed mb-4">
                  I'm passionate about clean code, user experience, and building
                  things that matter. Whether it's a personal project or
                  something bigger, I approach every line of code with the same
                  curiosity I had when I wrote my first "Hello World."
                </p>
                <p className="text-black/70 dark:text-white/70 leading-relaxed">
                  The journey continues. There's always something new to learn,
                  a better way to solve a problem, or a project idea waiting to
                  come to life. And I'm here for all of it.
                </p>
              </>
            }
          />
        </div>
      </div>

      {/* Footer Section */}
      <div className="max-w-4xl mx-auto px-6 pb-32">
        <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-2xl p-8 text-center backdrop-blur-sm">
          <Heart className="size-8 mx-auto mb-4 text-black dark:text-white" />
          <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
            Let's Build Something Together
          </h3>
          <p className="text-black/60 dark:text-white/60 mb-6 max-w-xl mx-auto">
            I'm always open to new opportunities, collaborations, and
            interesting conversations about technology and development.
          </p>
          <a
            href="https://mail.google.com/mail/u/0/?fs=1&to=tusharkmr4126@gmail.com&tf=cm"
            className="inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:scale-105 transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
};

// Timeline Item Component
const TimelineItem = ({ icon, title, date, content }) => {
  return (
    <div className="relative pl-16">
      {/* Timeline Dot */}
      <div className="absolute left-9 top-2 w-7 h-7 rounded-full bg-black dark:bg-white flex items-center justify-center text-white dark:text-black -ml-3.5">
        {icon}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <div className="flex items-baseline gap-4 flex-wrap">
          <h2 className="text-2xl font-bold text-black dark:text-white">
            {title}
          </h2>
          <span className="text-sm text-black/50 dark:text-white/50">
            {date}
          </span>
        </div>
        <div className="mt-4">{content}</div>
      </div>
    </div>
  );
};

export default AboutPage;
