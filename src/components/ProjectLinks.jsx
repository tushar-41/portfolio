import React from "react";
import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 active:scale-95";

const ProjectLinks = ({ project, className }) => (
  <div className={cn("flex flex-wrap gap-3", className)}>
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} live demo`}
      className={cn(base, "bg-black dark:bg-white text-white dark:text-black")}
    >
      <ExternalLink className="size-4" />
      Live demo
    </a>
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} source code`}
      className={cn(base, "border border-black/20 dark:border-white/20 text-black dark:text-white hover:border-black dark:hover:border-white")}
    >
      <Github className="size-4" />
      Code
    </a>
  </div>
);

export default ProjectLinks;
