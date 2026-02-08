import React from "react";
import ProjectCard from "./ProjectCard";
import { Code2, ExternalLinkIcon, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";

const Projects = () => {
  return (
    <div className="space-y-8 md:max-w-3xl md:mx-auto max-w-xl">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-2xl p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-3">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-black to-black/60 dark:from-white dark:to-white/60 bg-clip-text text-transparent">
            Projects
          </h1>
        </div>
        <p className="text-black/60 dark:text-white/60 text-base max-w-2xl">
          A collection of projects I've built while learning and experimenting
          with modern web technologies. Each project represents a step forward
          in my development journey.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProjectCard
          name="WiseMoney"
          description="A real-time expense sharing platform that allows users to track, split, and settle shared expenses across groups with instant balance updates and activity tracking."
          image="/wisemoney.png"
          github="https://github.com/tushar-41/wisemoney"
          live="https://wisemoney.vercel.app"
          techs={["Next.js", "Convex", "Clerk", "Tailwind CSS"]}
          featured={true}
        />

        <ProjectCard
          name="SmartCreate"
          description="An AI-powered CMS platform enabling creators to write, edit, publish, and manage rich content with AI-assisted editing, real-time data storage, and optimized media delivery."
          image="/smartcreate.png"
          github="https://github.com/tushar-41/smartcreate"
          live="https://smartcreate.vercel.app"
          techs={[
            "Next.js",
            "Tailwind CSS",
            "Shadcn UI",
            "Convex",
            "ImageKit",
            "Clerk",
            "AI APIs",
          ]}
        />

        <ProjectCard
          name="EliteCollege"
          description="A student-focused platform that ranks IPU colleges based on structured public data, helping students compare institutions using filters and ranking logic."
          image="/elitecollege.png"
          github="https://github.com/tushar-41/elitecollege"
          live="https://elitecollege.vercel.app"
          techs={["Next.js", "Tailwind CSS", "Vercel"]}
        />
      </div>

      {/* Load more projects */}
      <div className="text-center">
        <Link href={"/projects"}>
          <Button
            className={
              "text-sm text-black dark:text-white hover:cursor-pointer font-serif border-1 border-solid bg-gradient-to-br from-white/80 via-black/30 to-white dark:bg-gradient-to-br dark:from-black dark:via-white/30 dark:to-black/50"
            }
          >
            Load more..
          </Button>
        </Link>
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-2xl p-8 text-center backdrop-blur-sm">
        <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
          Want to see more?
        </h3>
        <p className="text-black/60 dark:text-white/60 mb-6">
          Check out my GitHub for additional projects and contributions
        </p>
        <a
          href="https://github.com/tushar-41"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:scale-105 transition-all duration-300"
        >
          Visit GitHub
          <ExternalLinkIcon className="size-4" />
        </a>
      </div>
    </div>
  );
};

export default Projects;
