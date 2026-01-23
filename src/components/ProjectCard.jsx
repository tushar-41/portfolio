import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import TechUsed from "./techUsed";
import Image from "next/image";

const ProjectCard = ({ name, description }) => {
  return (
    <div
      className="
        group relative max-w-sm rounded-xl
        border border-neutral-300 dark:border-neutral-700
        bg-white dark:bg-neutral-900
        p-4 my-6
      "
    >
      {/* Image Section */}
      <div
        className="
          h-auto w-full rounded-lg
          bg-neutral-200 dark:bg-neutral-800
          overflow-hidden hover:-translate-y-1 duration-500 transition-all
        "
      >
        <Image
          src="/wisemoney.png"
          alt="Logo"
          width="400"
          height="300"
          className="hover:scale-105 transition-all duration-300 border-2 border-neutral-400 rounded-xl"
        />
      </div>

      {/* Content */}
      <div className="mt-4 space-y-4">
        <h1 className="text-sm font-semibold text-neutral-700 dark:text-white">
          {name}
        </h1>

        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          {description}
        </p>
      </div>
      {/* Tech used */}
      <div className="flex flex-wrap gap-2 my-4">
        <TechUsed tech={"Node.js"} />
        <TechUsed tech={"JavaScript"} />
        <TechUsed tech={"Express.Js"} />
        <TechUsed tech={"Html"} />
        <TechUsed tech={"BootStrap"} />
        <TechUsed tech={"Css"} />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 mt-10">
        <Link href="https://github.com/tushar-41" target="_blank">
          <Button
            className="
              text-xs px-3 py-1 text-white
              bg-neutral-700 hover:bg-neutral-800
              dark:bg-neutral-800 dark:hover:bg-neutral-700
            "
          >
            GitHub
          </Button>
        </Link>

        <Link href="#">
          <Button
            className="
              text-xs px-4 py-1
              bg-black/30 hover:bg-black/50
              text-white
            "
          >
            Live
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
