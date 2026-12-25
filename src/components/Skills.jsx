import React from "react";
import TechUsed from "./techUsed";
import { Marquee } from "./ui/marquee";

const Skills = () => (
  <div className="max-w-3xl">
    <div
      aria-hidden="true"
      className="mt-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <Marquee pauseOnHover repeat={2} className="[--gap:2.5rem]">
        {highlights.map((name) => (
          <span key={name} className="text-2xl font-serif text-black/40 dark:text-white/40 whitespace-nowrap">
            {name}
          </span>
        ))}
      </Marquee>
    </div>
    {groups.map(({ title, techs }) => (
      <div key={title} className="reveal mt-7">
        <h3 className="text-2xl font-serif text-black dark:text-white">{title}</h3>
        <div className="flex flex-wrap gap-3 mt-3">
          {techs.map((name) => (
            <TechUsed tech={name} key={name} />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default Skills;

const highlights = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Convex",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Prisma",
  "Docker",
];

const groups = [
  {
    title: "Frontend",
    techs: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Material UI",
      "Shadcn/ui",
      "Redux Toolkit",
      "React Query",
      "Zustand",
      "SWR",
      "Webpack",
      "WebRTC",
    ],
  },
  {
    title: "Backend",
    techs: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Python",
      "Microsoft Graph API",
      "Cron Jobs",
      "GraphQL",
      "RESTful APIs",
      "WebSockets",
      "Socket.io",
      "Firebase Admin SDK",
      "Clerk Auth",
      "Cloudinary",
      "Drizzle ORM",
    ],
  },
  {
    title: "DevOps and tools",
    techs: [
      "Git",
      "GitHub Actions",
      "Docker",
      "Kubernetes",
      "Vercel",
      "Railway",
      "AWS (S3, Lambda, EC2)",
      "NGINX",
      "Postman",
      "Zod",
      "ESLint",
      "Prettier",
      "CI/CD Pipelines",
      "Figma",
      "Chrome DevTools",
    ],
  },
  {
    title: "Database",
    techs: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Supabase",
      "Firestore",
      "Redis",
      "Convex",
      "Prisma ORM",
    ],
  },
];
