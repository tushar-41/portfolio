import {
  ArrowRight,
  Briefcase,
  Code2,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import React from "react";

const About = () => {
  return (
    <div className="space-y-8 max-w-3xl">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-2xl p-8 backdrop-blur-sm overflow-hidden">
        {/* Decorative Element */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-black/5 to-transparent dark:from-white/5 dark:to-transparent rounded-full blur-3xl" />

        <div className="relative flex flex-col md:flex-row gap-6 items-start md:items-center">
          {/* Profile Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-black/5 dark:from-white/20 dark:to-white/5 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300" />
            <img
              src="/pic-portfolio.jpg"
              alt="Tushar Kumar"
              className="relative size-28 md:size-32 rounded-full border-2 border-black/20 dark:border-white/20 object-cover shadow-lg group-hover:scale-105 transition-transform duration-300"
            />
            {/* Online Indicator */}
            <div className="absolute bottom-2 right-2 size-4 bg-green-500 rounded-full border-2 border-white dark:border-black animate-pulse" />
          </div>

          {/* Name and Status */}
          <div className="flex-1 space-y-3">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-black to-black/60 dark:from-white dark:to-white/60 bg-clip-text text-transparent mb-2">
                Tushar Kumar
              </h1>
              <p className="text-lg text-black/60 dark:text-white/60 font-medium">
                Full-Stack Developer & Student
              </p>
            </div>

            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700/50 rounded-full">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-green-500" />
              </span>
              <span className="text-sm font-medium text-green-700 dark:text-green-400">
                Available for work
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* About Content */}
      <div className="bg-gradient-to-br from-transparent via-black/5 to-transparent dark:from-transparent dark:via-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-2xl p-8 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-3xl font-bold text-black dark:text-white">
            About Me
          </h2>
        </div>

        <div className="space-y-4">
          <p className="text-base md:text-lg text-black/70 dark:text-white/70 leading-relaxed">
            Hi, I'm{" "}
            <span className="font-semibold text-black dark:text-white">
              Tushar
            </span>{" "}
            👋
          </p>

          <p className="text-base md:text-lg text-black/70 dark:text-white/70 leading-relaxed">
            A 3rd-year student passionate about building things from scratch.
            I'm constantly learning and growing through solo projects while
            actively seeking internship opportunities to expand my skills in
            modern frameworks and technologies.
          </p>

          <p className="text-base md:text-lg text-black/70 dark:text-white/70 leading-relaxed">
            Every day brings new challenges and learning opportunities. I
            believe in learning by doing, and I'm always excited to collaborate
            with others who share the same passion for building amazing
            products.
          </p>

          {/* CTA Button */}
          <div className="pt-4">
            <Link href={"https://x.com/tushar__46"}>
              <button className="group inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-medium transition-all duration-300 hover:gap-4 hover:shadow-lg hover:scale-105 active:scale-95">
                <span>Let's talk</span>
                <ArrowRight className="size-4 transition-transform group-hover:tr anslate-x-1" />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats/Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {highlights.map((highlight, index) => {
          const Icon = highlight.icon;
          return (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent border border-black/20 dark:border-white/20 rounded-xl p-6 hover:border-black dark:hover:border-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-black/5 dark:bg-white/5 group-hover:bg-black dark:group-hover:bg-white transition-all duration-300">
                  <Icon className="size-5 text-black dark:text-white group-hover:text-white dark:group-hover:text-black transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-black dark:text-white mb-1">
                    {highlight.title}
                  </h3>
                  <p className="text-sm text-black/60 dark:text-white/60">
                    {highlight.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default About;

const highlights = [
  {
    icon: GraduationCap,
    title: "Student Developer",
    description: "3rd year, learning through building real projects",
  },
  {
    icon: Code2,
    title: "Modern Stack",
    description: "Experienced in latest frameworks and technologies",
  },
  {
    icon: Briefcase,
    title: "Open to Work",
    description: "Seeking internship opportunities to grow",
  },
];
