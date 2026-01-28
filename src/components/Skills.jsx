import React from "react";
import TechUsed from "./techUsed";

const Skills = () => {
  return (
    <div className="h-auto max-w-3xl ">
      <h1 className="text-2xl mt-3 font-serif text-black dark:text-white">
        Frontend Skill
      </h1>
      <div className="flex flex-wrap gap-4 mt-1">
        {frontendTechs.map((name, idx) => (
          <TechUsed tech={`${name}`} key={idx} id={idx} />
        ))}
      </div>
      <h1 className="text-2xl mt-7 font-serif text-black dark:text-white">
        Backend Skill
      </h1>
      <div className="flex flex-wrap gap-4 mt-1">
        {backendTechs.map((name, idx) => (
          <TechUsed tech={`${name}`} key={idx} id={idx} />
        ))}
      </div>
      <h1 className="text-2xl mt-7 font-serif text-black dark:text-white">
        Devops and Tools
      </h1>
      <div className="flex flex-wrap gap-4 mt-1">
        {devopsAndTools.map((name, idx) => (
          <TechUsed tech={`${name}`} key={idx} id={idx} />
        ))}
      </div>
      <h1 className="text-2xl mt-7 font-serif text-black dark:text-white">
        Database
      </h1>
      <div className="flex flex-wrap gap-4 mt-1">
        {databaseTechs.map((name, idx) => (
          <TechUsed tech={`${name}`} key={idx} id={idx} />
        ))}
      </div>
    </div>
  );
};

export default Skills;

const frontendTechs = [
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
];

const devopsAndTools = [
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
];

const databaseTechs = [
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Supabase",
  "Firestore",
  "Redis",
  "Prisma ORM",
];

const backendTechs = [
  "Node.js",
  "Express.js",
  "GraphQL",
  "RESTful APIs",
  "WebSockets",
  "Socket.io",
  "Firebase Admin SDK",
  "Clerk Auth",
  "Cloudinary",
  "Drizzle ORM",
];
