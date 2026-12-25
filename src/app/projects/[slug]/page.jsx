import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProjectLinks from "@/components/ProjectLinks";
import TechUsed from "@/components/techUsed";
import { getProject, projects } from "@/data/projects";

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    openGraph: { title: project.name, description: project.description, images: [project.image] },
  };
}

const ProjectPage = async ({ params }) => {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="min-h-screen max-w-4xl mx-auto px-4 pt-28 pb-24 text-black dark:text-white">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="size-4" />
        All projects
      </Link>

      <header className="rise mt-8 space-y-5">
        <p className="text-sm text-black/50 dark:text-white/50">
          {project.kind}, {project.year}
        </p>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">{project.name}</h1>
        <p className="max-w-2xl text-lg text-black/70 dark:text-white/70 leading-relaxed">{project.overview}</p>
        <ProjectLinks project={project} />
      </header>

      <div
        className="rise relative mt-10 aspect-[1.95] overflow-hidden rounded-2xl border border-black/20 dark:border-white/20"
        style={{ "--i": 2 }}
      >
        <Image
          src={project.image}
          alt={`${project.name} screenshot`}
          fill
          preload
          sizes="(min-width: 896px) 864px, 100vw"
          className="object-cover object-top"
        />
      </div>

      <section className="mt-16">
        <h2 className="text-3xl font-serif">What it does</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {project.features.map(({ title, text }) => (
            <div key={title} className="reveal">
              <div className="spotlight relative h-full rounded-2xl border border-black/20 dark:border-white/20 p-6">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-black/60 dark:text-white/60 leading-relaxed">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-3xl font-serif">How it is built</h2>
        <ul className="mt-6 divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
          {project.build.map((point) => (
            <li key={point} className="reveal py-5 text-black/70 dark:text-white/70 leading-relaxed">
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechUsed key={t} tech={t} />
          ))}
        </div>
      </section>

      <Link
        href={`/projects/${next.slug}`}
        className="spotlight group relative mt-16 flex items-center justify-between gap-4 rounded-2xl border border-black/20 dark:border-white/20 p-8 hover:border-black dark:hover:border-white transition-colors"
      >
        <span>
          <span className="block text-sm text-black/50 dark:text-white/50">Next project</span>
          <span className="mt-1 block text-2xl font-bold">{next.name}</span>
        </span>
        <ArrowRight className="size-6 transition-transform group-hover:translate-x-2" />
      </Link>
    </article>
  );
};

export default ProjectPage;
