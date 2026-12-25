import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowRight, Check } from "lucide-react";
import ProjectLinks from "@/components/ProjectLinks";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects",
  description: "Full-stack projects by Tushar Kumar: what they do and how they are built.",
};

const ProjectsPage = () => (
  <div className="min-h-screen max-w-4xl mx-auto px-4 pt-32 pb-24">
    <div className="rise">
      <h1 className="text-5xl font-serif text-black dark:text-white">Projects</h1>
      <p className="mt-4 max-w-2xl text-lg text-black/60 dark:text-white/60">
        Four products, from expense sharing to AI publishing. Each has a page on its features and how it is built.
      </p>
    </div>

    <div className="mt-16 space-y-20">
      {projects.map((project, i) => (
        <article key={project.slug} className="reveal grid items-center gap-8 md:grid-cols-2">
          <Link
            href={`/projects/${project.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className={`spotlight group relative block aspect-[1.95] overflow-hidden rounded-2xl border border-black/20 dark:border-white/20 ${i % 2 ? "md:order-2" : ""}`}
          >
            <Image
              src={project.image}
              alt=""
              fill
              preload={i === 0}
              sizes="(min-width: 768px) 416px, 100vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-black/50 dark:text-white/50">
                {project.kind}, {project.year}
              </p>
              <h2 className="mt-1 text-3xl font-bold text-black dark:text-white">{project.name}</h2>
            </div>
            <p className="text-black/70 dark:text-white/70 leading-relaxed">{project.description}</p>
            <ul className="space-y-1.5 text-sm text-black/70 dark:text-white/70">
              {project.features.slice(0, 3).map(({ title }) => (
                <li key={title} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0" />
                  {title}
                </li>
              ))}
            </ul>
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex items-center gap-2 font-medium text-black dark:text-white underline underline-offset-4"
            >
              How {project.name} works
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <ProjectLinks project={project} />
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default ProjectsPage;
