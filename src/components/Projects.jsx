import React from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

const Projects = () => (
  <div className="space-y-8">
    <div className="reveal">
      <h2 className="text-4xl font-bold text-black dark:text-white">Projects</h2>
      <p className="mt-3 text-black/60 dark:text-white/60 max-w-2xl">
        Full-stack products I designed, built and deployed. Open one to see what it does and how it works.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>

    <div className="flex flex-wrap justify-center gap-3">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium hover:scale-105 transition-all duration-300"
      >
        See all the details
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
      <a
        href="https://github.com/tushar-41"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center px-6 py-3 rounded-full font-medium border border-black/20 dark:border-white/20 text-black dark:text-white hover:border-black dark:hover:border-white transition-colors duration-300"
      >
        More on GitHub
      </a>
    </div>
  </div>
);

export default Projects;
