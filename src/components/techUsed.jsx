import React from "react";

const TechUsed = ({ tech }) => (
  <span className="px-3 py-1.5 text-xs font-medium rounded-lg cursor-default bg-white/80 dark:bg-black/30 border border-black/20 dark:border-white/20 text-black/70 dark:text-white/70 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black hover:border-black dark:hover:border-white hover:-translate-y-0.5 transition-all duration-300">
    {tech}
  </span>
);

export default TechUsed;
