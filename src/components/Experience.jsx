import React from "react";
import { experience } from "@/data/experience";
import TechUsed from "./techUsed";

const Experience = () => (
  <div>
    <h2 className="reveal text-4xl font-bold text-black dark:text-white">Experience</h2>

    <div className="relative mt-8">
      {/* The line fills in as you scroll */}
      <div aria-hidden="true" className="absolute left-[7px] top-3 bottom-0 w-px bg-black/10 dark:bg-white/15">
        <div className="timeline-fill h-full w-full origin-top bg-black dark:bg-white" />
      </div>

      <ol className="space-y-8">
        {experience.map(({ company, role, period, place, points, tech }) => (
          <li key={company} className="relative pl-8 md:pl-10">
            <span
              aria-hidden="true"
              className="absolute left-0 top-7 size-[15px] rounded-full border-[3px] border-white dark:border-black bg-black dark:bg-white"
            />
            <div className="reveal">
              <div className="spotlight relative rounded-2xl border border-black/20 dark:border-white/20 p-5 md:p-6 hover:border-black dark:hover:border-white transition-colors duration-300">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-bold text-black dark:text-white">{company}</h3>
                  <p className="text-sm text-black/60 dark:text-white/60">{period}</p>
                </div>
                <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                  {role}, {place}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm md:text-base text-black/70 dark:text-white/70 leading-relaxed">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tech.map((name) => (
                    <TechUsed key={name} tech={name} />
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </div>
);

export default Experience;
