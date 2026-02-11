import Link from "next/link";
import Image from "next/image";
import React from "react";
import { ExternalLink, Github } from "lucide-react";

const page = () => {
  return (
    <div className="min-h-screen flex flex-col items-center max-w-3xl mx-auto px-4">
      <h1 className="text-5xl font-serif text-black dark:text-white/50 leading-1 font-manrope-400 w-full mt-40">
        Projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 w-full mb-10">
        {projects.map((project, idx) => {
          const { url, name, description, tech, github, image } = project;

          return (
            <div
              key={idx}
              className="group relative bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-2xl overflow-hidden hover:scale-[1.02] duration-300 transition-all backdrop-blur-sm"
            >
              {/* Project Image */}
              <div className="relative w-full h-48 overflow-hidden bg-black/5 dark:bg-white/5">
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Title */}
                <h3 className="text-xl font-bold text-black dark:text-white">
                  {name}
                </h3>

                {/* Description */}
                <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed">
                  {description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black/70 dark:text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-2">
                  {github && (
                    <Link
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full border border-black/20 dark:border-white/20 bg-black/5 dark:bg-white/5 text-black dark:text-white text-sm hover:bg-black/10 dark:hover:bg-white/10 transition-all"
                    >
                      <Github className="size-4" />
                      Code
                    </Link>
                  )}
                  <Link
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-black dark:bg-white text-white dark:text-black text-sm hover:scale-105 transition-all"
                  >
                    <ExternalLink className="size-4" />
                    Live Demo
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default page;

const projects = [
  {
    name: "WiseMoney",
    url: "https://wisemoney.vercel.app",
    github: "https://github.com/tushar-41/wisemoney",
    image: "/wisemoney.png",
    description:
      "A real-time expense sharing platform that allows users to track, split, and settle shared expenses across groups with instant balance updates and activity tracking.",
    tech: ["Next.js", "Convex", "Clerk", "Tailwind CSS"],
  },
  {
    name: "SmartCreate",
    url: "https://smartcreate.vercel.app",
    github: "https://github.com/tushar-41/smartcreate",
    image: "/smartcreate.png",
    description:
      "An AI-powered CMS platform enabling creators to write, edit, publish, and manage rich content with AI-assisted editing, real-time data storage, and optimized media delivery.",
    tech: [
      "Next.js",
      "Tailwind CSS",
      "Shadcn UI",
      "Convex",
      "ImageKit",
      "Clerk",
      "AI APIs",
    ],
  },
  {
    name: "CozySphere",
    url: "https://cozysphere.onrender.com",
    github:
      "https://github.com/tushar-41/Cozysphere---A-travel-and-listing-website",
    image: "/cozysphere.png",
    description:
      "A travel and stay listing website inspired by modern rental platforms, allowing users to explore listings, view detailed property information, and post reviews for different places.",
    tech: [
      "Node.js",
      "Express.js",
      "EJS",
      "Bootstrap",
      "HTML",
      "CSS",
      "Passport.js",
    ],
  },
  {
    name: "EliteCollege",
    url: "https://elitecollege.vercel.app",
    github: "https://github.com/tushar-41/elitecollege",
    image: "/elitecollege.png",
    description:
      "A student-focused platform that ranks IPU colleges based on structured public data, helping students compare institutions using filters and ranking logic.",
    tech: ["Next.js", "Tailwind CSS", "Vercel"],
  },

  {
    name: "Tic-Tac-Toe",
    url: "https://tic-tac-toe-gold-two.vercel.app/",
    github: "https://github.com/tushar-41/tic-tac-toe",
    image: "/ttt.png",
    description:
      "A classic tic-tac-toe game with an intuitive interface, smooth animations, and intelligent AI opponent. Perfect for quick gaming sessions and learning game logic.",
    tech: ["React", "JavaScript", "CSS3", "Game Logic"],
  },
  {
    name: "Stone Paper Scissors",
    url: "https://sps-blond.vercel.app/",
    github: "https://github.com/tushar-41/stone-paper-scissors",
    image: "/sps.png",
    description:
      "An interactive stone-paper-scissors game with engaging animations, score tracking, and multiplayer support. Built with vanilla JavaScript for fun and learning.",
    tech: ["JavaScript", "HTML5", "CSS3", "DOM"],
  },
];
