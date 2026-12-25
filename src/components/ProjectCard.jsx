import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import ProjectLinks from "./ProjectLinks";
import TechUsed from "./techUsed";

const ProjectCard = ({ project }) => {
  const { slug, name, kind, year, description, image, tech } = project;
  return (
    <article className="reveal h-full">
      <div className="spotlight group relative flex h-full flex-col rounded-2xl overflow-hidden border border-black/20 dark:border-white/20 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent hover:border-black dark:hover:border-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
        <Link
          href={`/projects/${slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-[1.95] overflow-hidden bg-black/5 dark:bg-white/5"
        >
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 768px) 372px, 100vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div>
            <p className="text-xs text-black/50 dark:text-white/50">
              {kind}, {year}
            </p>
            <h3 className="mt-1 text-xl font-bold text-black dark:text-white">
              <Link href={`/projects/${slug}`} className="inline-flex items-center gap-1">
                {name}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </h3>
          </div>
          <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tech.slice(0, 4).map((t) => (
              <TechUsed key={t} tech={t} />
            ))}
          </div>
          <ProjectLinks project={project} className="mt-auto pt-2" />
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
