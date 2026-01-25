import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="min-h-screen text-white flex flex-col items-center max-w-3xl mx-auto">
      <h1 className="text-4xl text-black/40 dark:text-stone-400 leading-1 font-manrope-400 w-full mt-40">
        Projects
      </h1>

      <div className="grid grid-cols-2 gap-2 mt-10 w-full">
        {projects.map((project, idx) => {
          const { url, name, description, tech } = project;

          return (
            <div
              key={idx}
              className="h-60 w-90 border border-white/20 rounded-lg hover:scale-105 duration-300 transition-all py-4 px-2 hover:outline hover:outline-gray-500 hover:outline-offset-4"
            >
              {/* Title */}
              <h3 className="text-sm p-2 bg-stone-600/80 text-white border border-gray-600/60 rounded-xl w-fit">
                {name}
              </h3>

              {/* Description */}
              <p className="mt-3 text-xs text-white/70 leading-relaxed">
                {description}
              </p>

              {/* Tech Stack */}
              <div className="mt-4 flex flex-wrap gap-2">
                {tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-[10px] px-2 py-1 rounded-full border border-white/20 bg-white/10 text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Link */}
              <Link href={url} className="flex gap-1 mt-5">
                <h4 className="text-xs text-white underline underline-offset-4">
                  Visit {name}
                </h4>
              </Link>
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
    description:
      "A personal finance app to manage expenses, track income, and view spending insights with a clean UI.",
    tech: ["React", "Tailwind", "API", "Charts"],
  },
  {
    name: "Cozysphere",
    url: "https://cozysphere.onrender.app",
    description:
      "A modern platform focused on smooth UI and interactive components for a better user experience.",
    tech: ["MERN", "MongoDB", "Express", "UI/UX"],
  },
  {
    name: "Elite College",
    url: "https://elitecollege.vercel.app",
    description:
      "A college website with modern layout, navigation, and responsive design for students and staff.",
    tech: ["Next.js", "Tailwind", "Responsive UI"],
  },
  {
    name: "Currency Converter",
    url: "#",
    description:
      "A currency conversion tool using live exchange rates to convert between multiple currencies instantly.",
    tech: ["JavaScript", "API", "React"],
  },
  {
    name: "Stone Paper scissors",
    url: "#",
    description:
      "A fun mini-game built with simple logic, smooth animations, and interactive gameplay.",
    tech: ["JavaScript", "Game Logic", "DOM"],
  },
];
