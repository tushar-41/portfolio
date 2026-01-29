import React from "react";
import ProjectCard from "./ProjectCard";
import { Code2, ExternalLinkIcon, Sparkles } from "lucide-react";

const Projects = () => {
  return (
    <div className="space-y-8 max-w-3xl">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-2xl p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-3">
          <Code2 className="size-7 text-black dark:text-white" />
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
          name="Cozysphere"
          description="An Airbnb-inspired platform for booking and listing properties. Features real-time availability, user authentication, and interactive maps for travelers to find their perfect stay."
          image="/wisemoney.png"
          github="https://github.com/tushar-41"
          live="#"
          techs={["Next.js", "MongoDB", "Tailwind CSS", "Mapbox"]}
          featured={true}
        />

        <ProjectCard
          name="Wise Money"
          description="A real-time expense tracking application built with Next.js and Convex. Track your spending habits, set budgets, and gain insights into your financial health with beautiful visualizations."
          image="/wisemoney.png"
          github="https://github.com/tushar-41"
          live="#"
          techs={["Next.js", "Convex", "TypeScript", "Chart.js"]}
        />

        <ProjectCard
          name="TTT"
          description="An interactive gaming website designed for relaxation and fun. Take a break from work with engaging mini-games and challenges. Perfect for unwinding after a long day."
          image="/wisemoney.png"
          github="https://github.com/tushar-41"
          live="#"
          techs={["React", "JavaScript", "CSS3", "Framer Motion"]}
        />

        <ProjectCard
          name="Agentix"
          description="Intelligent automation platform that streamlines your daily workflow. Automate email responses, schedule management, and routine tasks to boost productivity and save time."
          image="/wisemoney.png"
          github="https://github.com/tushar-41"
          live="#"
          techs={["Node.js", "OpenAI", "Express", "PostgreSQL"]}
        />

        <ProjectCard
          name="TradeX"
          description="Real-time stock trading platform with live market data, advanced charting tools, and portfolio management. Built for traders who need fast, reliable, and intuitive trading experience."
          image="/wisemoney.png"
          github="https://github.com/tushar-41"
          live="#"
          techs={["React", "WebSocket", "D3.js", "Redis"]}
        />

        <ProjectCard
          name="FlowX"
          description="Business process automation platform that helps companies streamline operations. Create custom workflows, integrate with existing tools, and automate repetitive business tasks effortlessly."
          image="/wisemoney.png"
          github="https://github.com/tushar-41"
          live="#"
          techs={["Next.js", "Prisma", "Stripe", "Zapier API"]}
        />
      </div>

      {/* Footer CTA */}
      <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-2xl p-8 text-center backdrop-blur-sm">
        <Sparkles className="size-8 mx-auto mb-4 text-black dark:text-white" />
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
